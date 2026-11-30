// docs · LE-DOCS files are encrypted at rest with AES-256-GCM (AGENTS.md: UU PDP). Contents are never logged.
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const DIR = path.join(process.cwd(), "storage", "docs");
const file = (id: string) => path.join(DIR, `${id}.enc`);

function key() {
  const k = Buffer.from(process.env.DOCS_ENC_KEY ?? "", "base64");
  if (k.length !== 32) throw new Error("DOCS_ENC_KEY must be 32 bytes in base64 (see .env.example)");
  return k;
}

/** Encrypts and writes the file. The document id is bound in as AAD, so files cannot be swapped between rows. */
export async function saveEncrypted(id: string, data: Buffer) {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key(), iv).setAAD(Buffer.from(id));
  const enc = Buffer.concat([c.update(data), c.final()]);
  await mkdir(DIR, { recursive: true });
  await writeFile(file(id), enc);
  return { iv: iv.toString("base64"), authTag: c.getAuthTag().toString("base64") };
}

export async function readDecrypted(id: string, iv: string, authTag: string) {
  const d = createDecipheriv("aes-256-gcm", key(), Buffer.from(iv, "base64")).setAAD(Buffer.from(id));
  d.setAuthTag(Buffer.from(authTag, "base64"));
  return Buffer.concat([d.update(await readFile(file(id))), d.final()]);
}

export const removeFile = (id: string) => rm(file(id), { force: true });

export const removeAllFiles = (ids: string[]) => Promise.all(ids.map(removeFile));
