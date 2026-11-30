// docs · product/docs (us1, uf1, dt1). Every query is scoped to the owner, so one user can never reach another's files.
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { db } from "@/shared/db";
import { AppError } from "@/shared/http";
import { checkPhoto, sniffMime } from "./check";
import { readDecrypted, removeFile, saveEncrypted } from "./storage";
import { DOC_TYPES } from "./types";

const MAX_FILE = 15 * 1024 * 1024;
// shortcut: everyone gets the Basic quota (1 GB); plans are not stored yet. Read the plan here once billing exists.
const QUOTA = 1024 * 1024 * 1024;
const PHOTO_MIMES = ["image/jpeg", "image/png", "image/webp"];
const EXT: Record<string, string> = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "application/pdf": ".pdf" };

export const uploadInput = z.object({
  docType: z.enum(Object.keys(DOC_TYPES) as [string, ...string[]]),
  name: z.string().trim().max(120).optional(),
  expiresAt: z.iso.date().optional().or(z.literal("").transform(() => undefined)),
});
export const shareInput = z.object({ recipient: z.string().trim().min(2).max(120), days: z.union([z.literal(7), z.literal(30), z.literal(90)]) });
export const remindInput = z.object({ remind: z.boolean() });

const view = (d: {
  id: string; name: string; category: string; docType: string; mimeType: string; size: number;
  expiresAt: Date | null; remind: boolean; createdAt: Date; shares: { id: string; recipient: string; until: Date }[];
}) => ({
  id: d.id, name: d.name, category: d.category, docType: d.docType, mimeType: d.mimeType, size: d.size,
  expiresAt: d.expiresAt?.toISOString().slice(0, 10) ?? null, remind: d.remind, createdAt: d.createdAt.toISOString(),
  shares: d.shares.map((s) => ({ id: s.id, recipient: s.recipient, until: s.until.toISOString().slice(0, 10) })),
});

const activeShares = { where: { revokedAt: null, until: { gt: new Date() } }, orderBy: { createdAt: "asc" as const } };

export async function listDocs(ownerId: string) {
  const docs = await db.document.findMany({ where: { ownerId }, orderBy: { createdAt: "desc" }, include: { shares: activeShares } });
  return docs.map(view);
}

export async function uploadDoc(ownerId: string, input: z.infer<typeof uploadInput>, file: File) {
  const type = DOC_TYPES[input.docType];
  if (file.size === 0) throw new AppError(400, "The file is empty.");
  if (file.size > MAX_FILE) throw new AppError(413, "Files can be up to 15 MB.");
  const data = Buffer.from(await file.arrayBuffer());
  const mime = sniffMime(data);
  if (!mime || (type.photo && !PHOTO_MIMES.includes(mime)))
    throw new AppError(415, type.photo ? `Upload a photo (JPG, PNG or WEBP) of your ${type.label}.` : "Upload a PDF, JPG, PNG or WEBP file.");

  const used = await db.document.aggregate({ where: { ownerId }, _sum: { size: true } });
  if ((used._sum.size ?? 0) + data.length > QUOTA) throw new AppError(413, "Your LE-DOCS storage is full (1 GB). Remove a document first.");

  if (type.photo) {
    const problem = await checkPhoto(type, data);
    if (problem) throw new AppError(422, problem);
  }

  const id = randomUUID();
  const enc = await saveEncrypted(id, data);
  try {
    const doc = await db.document.create({
      data: {
        id, ownerId, docType: input.docType, category: type.category, mimeType: mime, size: data.length, ...enc,
        name: input.name || type.label,
        expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
        remind: Boolean(input.expiresAt),
      },
      include: { shares: activeShares },
    });
    return view(doc);
  } catch (e) {
    await removeFile(id); // no row, no orphan file
    throw e;
  }
}

async function owned(ownerId: string, id: string) {
  const doc = await db.document.findFirst({ where: { id, ownerId } });
  if (!doc) throw new AppError(404, "Document not found.");
  return doc;
}

/** The original file, decrypted, with a download name that keeps its real extension. */
export async function downloadDoc(ownerId: string, id: string) {
  const doc = await owned(ownerId, id);
  const data = await readDecrypted(doc.id, doc.iv, doc.authTag);
  const ext = EXT[doc.mimeType] ?? "";
  const filename = doc.name.toLowerCase().endsWith(ext) ? doc.name : doc.name + ext;
  return { data, mimeType: doc.mimeType, filename };
}

export async function deleteDoc(ownerId: string, id: string) {
  await owned(ownerId, id);
  await db.document.delete({ where: { id } });
  await removeFile(id);
}

export async function setRemind(ownerId: string, id: string, remind: boolean) {
  await owned(ownerId, id);
  await db.document.update({ where: { id }, data: { remind } });
}

export async function shareDoc(ownerId: string, id: string, input: z.infer<typeof shareInput>) {
  await owned(ownerId, id);
  const until = new Date(Date.now() + input.days * 24 * 60 * 60 * 1000);
  const s = await db.documentShare.create({ data: { documentId: id, recipient: input.recipient, until } });
  return { id: s.id, recipient: s.recipient, until: s.until.toISOString().slice(0, 10) };
}

export async function revokeShare(ownerId: string, documentId: string, shareId: string) {
  const r = await db.documentShare.updateMany({
    where: { id: shareId, documentId, revokedAt: null, document: { ownerId } },
    data: { revokedAt: new Date() },
  });
  if (r.count === 0) throw new AppError(404, "This share was not found or is already revoked.");
}
