// Run: node --test modules/docs/
import assert from "node:assert/strict";
import { test } from "node:test";
import { matchesRules, sniffMime } from "./check.ts";
import { readDecrypted, removeFile, saveEncrypted } from "./storage.ts";

test("sniffMime trusts the bytes, not the name", () => {
  assert.equal(sniffMime(Buffer.from([0xff, 0xd8, 0xff, 0xe0])), "image/jpeg");
  assert.equal(sniffMime(Buffer.from("%PDF-1.7")), "application/pdf");
  assert.equal(sniffMime(Buffer.from("hello, I am a .txt renamed to .jpg")), null);
});

test("matchesRules needs one hit per group and ignores OCR spacing", () => {
  const ktp = [["NIK"], ["PROVINSI", "KABUPATEN", "KOTA"]];
  assert.ok(matchesRules("PROVINSI DKI JAKARTA\nN I K : 3171...", ktp));
  assert.ok(!matchesRules("SURAT IZIN MENGEMUDI\nNama: Budi", ktp)); // a SIM in the KTP frame
  assert.ok(matchesRules("Kartu  Keluarga  No. 3171", [["KARTUKELUARGA"]]));
});

test("encrypted files round-trip and are bound to their id", async () => {
  process.env.DOCS_ENC_KEY = Buffer.alloc(32, 7).toString("base64");
  const data = Buffer.from("secret KTP bytes");
  const { iv, authTag } = await saveEncrypted("selftest-a", data);
  assert.deepEqual(await readDecrypted("selftest-a", iv, authTag), data);
  await assert.rejects(readDecrypted("selftest-b", iv, authTag)); // wrong id = no file / auth failure
  await removeFile("selftest-a");
});
