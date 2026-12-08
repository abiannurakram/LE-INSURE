// Run: node --test modules/docs/
import assert from "node:assert/strict";
import { test } from "node:test";
import { extractFields, matchesRules, sniffMime } from "./check.ts";
import { decrypt, encrypt } from "./storage.ts";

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

test("extractFields reads 'Label : value' lines and finds an unlabeled NIK", () => {
  const ktp = "PROVINSI DKI JAKARTA\nNIK : 3171234567890001\nNama : CONTOH PENGGUNA\nTempat/Tgl Lahir : JAKARTA, 01-01-1990\nnoise line";
  assert.deepEqual(extractFields(ktp), [
    ["NIK", "3171234567890001"], ["Nama", "CONTOH PENGGUNA"], ["Tempat/Tgl Lahir", "JAKARTA, 01-01-1990"],
  ]);
  assert.deepEqual(extractFields("N1K 3171 2345 6789 0001\nAgama: ISLAM"), [["NIK", "3171234567890001"], ["Agama", "ISLAM"]]);
  assert.deepEqual(extractFields("just text, no fields"), []);
});

test("encrypted files round-trip and are bound to their id", () => {
  process.env.DOCS_ENC_KEY = Buffer.alloc(32, 7).toString("base64");
  const data = Buffer.from("secret KTP bytes");
  const { iv, authTag, data: enc } = encrypt("selftest-a", data);
  assert.ok(!Buffer.from(enc).includes(data)); // stored bytes are not the plain file
  assert.deepEqual(decrypt("selftest-a", iv, authTag, enc), data);
  assert.throws(() => decrypt("selftest-b", iv, authTag, enc)); // ciphertext moved to another row fails
});
