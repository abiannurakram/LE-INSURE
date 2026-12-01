// Run: npm run test. Checks the browser store's account rules with an in-memory localStorage.
import assert from "node:assert/strict";
import { test } from "node:test";

const mem = new Map();
Object.defineProperty(globalThis, "localStorage", {
  value: { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) },
});
const { request } = await import("./local-db.ts");
const post = (path, body) => request(path, { method: "POST", body });
const form = { name: "Contoh Pengguna", email: "Contoh@Example.com", phone: "81234567890", password: "Rahasia#2026", terms: true };

test("first visit seeds the sample catalog", async () => {
  await request("/docs/types");
  const db = JSON.parse(mem.get("le_insure_db"));
  assert.equal(db.catalog.advocates.length, 6);
  assert.ok(db.catalog.triage.every((t) => t.steps.length > 0));
});

test("register keeps only hashes, never the password or the code", async () => {
  const r = await post("/auth/register", form);
  assert.match(r.data.previewCode, /^\d{6}$/);
  const raw = mem.get("le_insure_db");
  assert.ok(!raw.includes(form.password) && !raw.includes(r.data.previewCode));
  assert.equal((await post("/auth/login", form)).status, 403); // not verified yet
});

test("OTP: wrong code refused, master code 123456 verifies and signs in", async () => {
  assert.equal((await post("/auth/verify", { email: form.email, code: "000001" })).status, 400);
  const r = await post("/auth/verify", { email: form.email, code: "123456" });
  assert.equal(r.status, 200);
  assert.equal(r.data.user.email, "contoh@example.com");
  assert.equal((await request("/auth/me")).status, 200);
});

test("login checks the password; each account has its own dashboard data", async () => {
  await post("/auth/logout");
  assert.equal((await request("/auth/me")).status, 401);
  assert.equal((await post("/auth/login", { ...form, password: "salah-sandi" })).status, 401);
  assert.equal((await post("/auth/login", form)).status, 200);
  assert.equal((await post("/auth/register", form)).status, 409); // email already verified

  const other = { ...form, email: "lain@example.com", phone: "82234567890" };
  const code = (await post("/auth/register", other)).data.previewCode;
  assert.equal((await post("/auth/verify", { email: other.email, code })).status, 200);
  const db = JSON.parse(mem.get("le_insure_db"));
  assert.deepEqual(Object.keys(db.users).sort(), ["contoh@example.com", "lain@example.com"]);
  assert.equal(db.session, "lain@example.com");
});
