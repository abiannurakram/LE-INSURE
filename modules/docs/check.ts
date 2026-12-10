// docs · server-side checks for uploads (the browser checks can be bypassed, these cannot).
import { mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { createWorker, type Worker } from "tesseract.js";
import type { DocType } from "./types";

/** File type from the first bytes, not from the name or the browser's claim. */
export function sniffMime(b: Buffer): string | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  if (b.toString("ascii", 0, 5) === "%PDF-") return "application/pdf";
  return null;
}

/** Upper case, no accents, only A–Z and 0–9: makes OCR noise like spaces and stray dots harmless. */
export const normalize = (t: string) => t.normalize("NFKD").toUpperCase().replace(/[^A-Z0-9]/g, "");

/** True when every rule group has at least one keyword in the text. */
export const matchesRules = (text: string, rules: string[][]) => {
  const n = normalize(text);
  return rules.every((group) => group.some((w) => n.includes(w)));
};

let worker: Promise<Worker> | null = null;
// /tmp is the only writable folder on Vercel.
const CACHE = path.join(tmpdir(), "le-insure-ocr");
// One OCR worker per server process; the Indonesian + English language data is downloaded once into the temp folder.
// tesseract.js does not create the cache folder and silently skips caching without it, so make it first.
const ocr = () =>
  (worker ??= mkdir(CACHE, { recursive: true })
    .then(() => createWorker(["ind", "eng"], 1, { cachePath: CACHE }))
    .catch((e) => {
      worker = null;
      throw e;
    }));

/**
 * Reads a photo with OCR and checks that it shows the expected document.
 * Returns the recognised text, or an error message for the user. Tries 0°, 90° and 270° so a sideways photo still passes.
 */
export async function readPhoto(type: DocType, data: Buffer): Promise<{ text: string } | { problem: string }> {
  const upright = await sharp(data).rotate().toBuffer(); // apply the camera's EXIF orientation
  const { width = 0, height = 0 } = await sharp(upright).metadata();
  if (Math.min(width, height) < 400) return { problem: "The photo is too small. Move closer so the document fills the frame." };

  // A worker that crashes on start never settles its promise, so give up after 25 s instead of hitting the 60 s function limit.
  let timer: NodeJS.Timeout | undefined;
  const w = await Promise.race([ocr(), new Promise<null>((ok) => (timer = setTimeout(ok, 25_000, null)))]).finally(() => clearTimeout(timer));
  if (!w) {
    worker = null;
    return { problem: "We could not read the photo right now. Please try again in a minute." };
  }
  for (const angle of [0, 90, 270]) {
    const img = await sharp(upright).rotate(angle).greyscale().normalize().resize({ width: 1800 }).png().toBuffer();
    const { data: out } = await w.recognize(img, { rotateAuto: true });
    if (!type.rules || matchesRules(out.text, type.rules)) return { text: out.text.trim() };
  }
  return { problem: `This doesn't look like a ${type.label}. Use a sharp, well-lit photo of the right document with all text readable.` };
}

/**
 * "Label : value" lines from the OCR text, e.g. "Nama : BUDI SANTOSO" on a KTP.
 * A 16-digit NIK is still found when OCR misread its label.
 * shortcut: line-based, so a value that wraps to the next line is cut off; use the e-KYC vendor's OCR for exact fields.
 */
export function extractFields(text: string): [string, string][] {
  const out: [string, string][] = [];
  for (const line of text.split("\n")) {
    const m = line.match(/^\s*([A-Za-z][A-Za-z/ .]{1,28}?)\s*[:;=]+\s*(\S.*?)\s*$/);
    if (m) out.push([m[1].trim(), m[2].slice(0, 120)]);
  }
  if (!out.some(([k]) => normalize(k) === "NIK")) {
    const nik = text.replace(/ /g, "").match(/(?<!\d)\d{16}(?!\d)/);
    if (nik) out.unshift(["NIK", nik[0]]);
  }
  return out.slice(0, 30);
}
