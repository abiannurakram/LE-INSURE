// docs · LE-DOCS files are encrypted at rest with AES-256-GCM (AGENTS.md: UU PDP). Contents are never logged.
// The ciphertext is stored in the Document row: serverless hosts (Vercel) have no writable disk.
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

function key() {
  const k = Buffer.from(process.env.DOCS_ENC_KEY ?? "", "base64");
  if (k.length !== 32) throw new Error("DOCS_ENC_KEY must be 32 bytes in base64 (see .env.example)");
  return k;
}

/** The document id is bound in as AAD, so ciphertext cannot be swapped between rows. */
export function encrypt(id: string, data: Buffer) {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key(), iv).setAAD(Buffer.from(id));
  const enc = Buffer.concat([c.update(data), c.final()]);
  return { iv: iv.toString("base64"), authTag: c.getAuthTag().toString("base64"), data: new Uint8Array(enc) };
}

export function decrypt(id: string, iv: string, authTag: string, enc: Uint8Array) {
  const d = createDecipheriv("aes-256-gcm", key(), Buffer.from(iv, "base64")).setAAD(Buffer.from(id));
  d.setAuthTag(Buffer.from(authTag, "base64"));
  return Buffer.concat([d.update(enc), d.final()]);
}
