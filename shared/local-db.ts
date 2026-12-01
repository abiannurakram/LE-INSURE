// Le-Insure without a server. Accounts, the session and each account's dashboard data live in this browser under
// one localStorage key ("le_insure_db"); LE-DOCS files live in IndexedDB, because localStorage only holds ~5 MB.
// The legacy app (public/le-insure/app.js) calls the same paths it used to send to /api, so its screens did not change.
// shortcut: everything stays in one browser and can be read in DevTools, so LE-DOCS is not encrypted at rest
// (AGENTS.md: UU PDP). Move to a real backend with encrypted storage before real users sign up.
import { DOC_TYPES } from "../modules/docs/types.ts"; // relative + .ts so node --test can load this file

const KEY = "le_insure_db";
const MASTER_OTP = "123456"; // testing: always accepted on the OTP screen
const MAX_FILE = 15 * 1024 * 1024;
const EXT: Record<string, string> = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp", "application/pdf": ".pdf" };

/** [name, field, city, fee per 60-min consultation in Rp, years of practice, availability]. Sample profiles (AGENTS.md). */
type Advocate = [string, string, string, number, number, string];
const ADVOCATES: Advocate[] = [
  ["Adv. Rina Kusuma, S.H.", "Rental & housing", "Jakarta", 350000, 12, "Available this week"],
  ["Adv. Bagus Hartono, S.H., M.H.", "Employment", "Jakarta", 400000, 15, "Available today"],
  ["Adv. Maya Lestari, S.H.", "Consumer & online purchases", "Bandung", 300000, 8, "Next opening in 3 days"],
  ["Adv. Yusuf Ramadhan, S.H.", "Family & inheritance", "Surabaya", 450000, 18, "Fully booked this week"],
  ["Adv. Clara Wijaya, S.H., LL.M.", "Contracts & business", "Jakarta", 500000, 11, "Available this week"],
  ["Adv. Dewi Anggraini, S.H.", "Employment", "Yogyakarta", 275000, 7, "Available today"],
];

/** Legal Triage categories with general next steps. General information only: Le-Insure gives no legal advice. */
type Triage = { cat: string; info: string; steps: string[] };
const TRIAGE: Triage[] = [
  { cat: "Employment", info: "Wages, contracts, termination or severance with an employer.",
    steps: ["Write down the key dates, amounts and who you spoke to.", "Keep your contract, payslips and any messages with your employer."] },
  { cat: "Rental / housing", info: "Deposits, rent, repairs or eviction with a landlord or tenant.",
    steps: ["Collect the lease, payment receipts and photos of the property.", "Put any request to the other side in writing and keep a copy."] },
  { cat: "Consumer / online purchase", info: "Goods or services that were not delivered, faulty or not as described.",
    steps: ["Save the order, payment proof and chats with the seller.", "Use the platform's complaint or refund process first and note its deadline."] },
  { cat: "Family / inheritance", info: "Marriage, divorce, custody, or dividing an estate.",
    steps: ["Gather family documents such as the KK, marriage book or birth certificates.", "Note who is involved and what has already been agreed."] },
  { cat: "Personal contract", info: "Loans, agreements or services between individuals.",
    steps: ["Keep the signed agreement and proof of every payment.", "Write down what was promised and what actually happened."] },
  { cat: "Other", info: "Any other legal question.",
    steps: ["Describe what happened in date order.", "Keep every document or message that relates to it."] },
];

type User = { name: string; email: string; phone: string; salt: string; hash: string; otp: string | null; verified: boolean; createdAt: string };
type Share = { id: string; recipient: string; until: string };
type Doc = {
  id: string; name: string; category: string; docType: string; mimeType: string; size: number;
  expiresAt: string | null; remind: boolean; createdAt: string; shares: Share[];
};
type Db = {
  v: 1; session: string | null; users: Record<string, User>; dash: Record<string, unknown>; docs: Record<string, Doc[]>;
  catalog: { advocates: Advocate[]; triage: Triage[] };
};
type Res = { status: number; data: Record<string, unknown> };

/* ---------- storage ---------- */

function save(db: Db) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

/** Reads the database; on the first visit (or after it was cleared) it starts with the seed data. */
function load(): Db {
  try {
    const db = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (db?.v === 1) return db;
  } catch {}
  const fresh: Db = { v: 1, session: null, users: {}, dash: {}, docs: {}, catalog: { advocates: ADVOCATES, triage: TRIAGE } };
  save(fresh);
  return fresh;
}

/** One IndexedDB request against the "files" store (key: document id, value: the file as a Blob). */
function files<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open("le_insure_files", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("files");
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const idb = open.result;
      const r = run(idb.transaction("files", mode).objectStore("files"));
      r.onsuccess = () => { resolve(r.result as T); idb.close(); };
      r.onerror = () => { reject(r.error); idb.close(); };
    };
  });
}

/* ---------- helpers ---------- */

const enc = new TextEncoder();
const b64 = (b: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b)));
const sha256 = async (s: string) => b64(await crypto.subtle.digest("SHA-256", enc.encode(s)));

/** Passwords are only ever stored as a PBKDF2 hash with a per-account salt (AGENTS.md). */
async function hashPassword(password: string, salt: string) {
  const k = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return b64(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100_000 }, k, 256));
}

const code6 = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000).padStart(6, "0");
const today = () => new Date().toISOString().slice(0, 10);
const ok = (data: Record<string, unknown> = {}, status = 200): Res => ({ status, data });
const fail = (status: number, error: string): Res => ({ status, data: { error } });
const publicUser = (u: User) => ({ name: u.name, email: u.email, phone: u.phone, since: u.createdAt });
const view = (d: Doc) => ({ ...d, shares: d.shares.filter((s) => s.until >= today()) });

/** File type from the first bytes, not from the name. */
function sniff(b: Uint8Array): string | null {
  const s = (from: number, to: number) => String.fromCharCode(...b.subarray(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && s(1, 4) === "PNG") return "image/png";
  if (s(0, 4) === "RIFF" && s(8, 12) === "WEBP") return "image/webp";
  if (s(0, 5) === "%PDF-") return "application/pdf";
  return null;
}

/* ---------- the routes app.js calls ---------- */

async function route(path: string, method: string, body: unknown): Promise<Res> {
  const db = load();
  const me = db.session ? db.users[db.session] : undefined;
  const j = (body && !(body instanceof FormData) ? body : {}) as Record<string, unknown>;
  const email = String(j.email ?? "").trim().toLowerCase();

  if (path === "/auth/register" && method === "POST") {
    const name = String(j.name ?? "").trim(), phone = String(j.phone ?? ""), password = String(j.password ?? "");
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^8\d{8,11}$/.test(phone) || password.length < 8 || j.terms !== true)
      return fail(400, "Check the form and try again.");
    if (db.users[email]?.verified) return fail(409, "An account with this email already exists. Log in instead.");
    const other = Object.values(db.users).find((u) => u.phone === phone && u.email !== email);
    if (other?.verified) return fail(409, "This phone number is already used by another account.");
    if (other) delete db.users[other.email]; // stale, never-verified sign-up
    const salt = crypto.randomUUID(), code = code6();
    db.users[email] = { name, email, phone, salt, hash: await hashPassword(password, salt), otp: await sha256(code), verified: false, createdAt: new Date().toISOString() };
    save(db);
    return ok({ previewCode: code });
  }
  if (path === "/auth/otp" && method === "POST") {
    const u = db.users[email];
    if (!u || u.verified) return fail(404, "Start the registration again.");
    const code = code6();
    u.otp = await sha256(code);
    save(db);
    return ok({ previewCode: code });
  }
  if (path === "/auth/verify" && method === "POST") {
    const u = db.users[email], code = String(j.code ?? "");
    if (!u || u.verified) return fail(400, "This code has expired. Ask for a new code.");
    if (code !== MASTER_OTP && u.otp !== (await sha256(code))) return fail(400, "That code doesn't match. Check it and try again.");
    u.verified = true;
    u.otp = null;
    db.session = email;
    save(db);
    return ok({ user: publicUser(u) });
  }
  if (path === "/auth/login" && method === "POST") {
    const u = db.users[email];
    const hash = await hashPassword(String(j.password ?? ""), u?.salt ?? "no-account"); // same work either way
    if (!u || hash !== u.hash) return fail(401, "Email or password is incorrect.");
    if (!u.verified) return fail(403, "Verify your account first. Register again with the same email to get a new code.");
    db.session = email;
    save(db);
    return ok({ user: publicUser(u) });
  }
  if (path === "/auth/logout" && method === "POST") {
    db.session = null;
    save(db);
    return ok();
  }
  if (path === "/docs/types") return ok(DOC_TYPES);

  if (!me?.verified) return fail(401, "Log in first.");
  const list = (db.docs[me.email] ??= []);

  if (path === "/auth/me" && method === "GET") return ok({ user: publicUser(me) });
  if (path === "/auth/me" && method === "DELETE") {
    await Promise.all(list.map((d) => files("readwrite", (s) => s.delete(d.id))));
    delete db.users[me.email];
    delete db.dash[me.email];
    delete db.docs[me.email];
    db.session = null;
    save(db);
    return ok();
  }
  if (path === "/docs" && method === "GET") return ok({ docs: list.map(view) });
  if (path === "/docs" && method === "POST") {
    const f = body as FormData, file = f.get("file"), key = String(f.get("docType") ?? ""), type = DOC_TYPES[key];
    if (!(file instanceof Blob) || !type) return fail(400, "Choose a document type and a file.");
    if (file.size === 0) return fail(400, "The file is empty.");
    if (file.size > MAX_FILE) return fail(413, "Files can be up to 15 MB.");
    const mime = sniff(new Uint8Array(await file.slice(0, 16).arrayBuffer()));
    if (!mime || (type.photo && mime === "application/pdf"))
      return fail(415, type.photo ? `Upload a photo (JPG, PNG or WEBP) of your ${type.label}.` : "Upload a PDF, JPG, PNG or WEBP file.");
    const expiresAt = String(f.get("expiresAt") ?? "");
    const doc: Doc = {
      id: crypto.randomUUID(), name: String(f.get("name") ?? "").trim().slice(0, 120) || type.label, category: type.category,
      docType: key, mimeType: mime, size: file.size, expiresAt: /^\d{4}-\d{2}-\d{2}$/.test(expiresAt) ? expiresAt : null,
      remind: Boolean(expiresAt), createdAt: new Date().toISOString(), shares: [],
    };
    await files("readwrite", (s) => s.put(file, doc.id));
    list.unshift(doc);
    try {
      save(db);
    } catch (e) {
      await files("readwrite", (s) => s.delete(doc.id)); // no list entry, no orphan file
      throw e;
    }
    return ok({ doc: view(doc) }, 201);
  }

  const m = path.match(/^\/docs\/([\w-]+)(?:\/shares(?:\/([\w-]+))?)?$/);
  const doc = m && list.find((d) => d.id === m[1]);
  if (!m || !doc) return fail(404, "Document not found.");
  if (path.endsWith("/shares") && method === "POST") {
    const recipient = String(j.recipient ?? "").trim(), days = Number(j.days);
    if (recipient.length < 2 || ![7, 30, 90].includes(days)) return fail(400, "Choose who to share with and for how long.");
    const share = { id: crypto.randomUUID(), recipient, until: new Date(Date.now() + days * 864e5).toISOString().slice(0, 10) };
    doc.shares.push(share);
    save(db);
    return ok({ share }, 201);
  }
  if (m[2] && method === "DELETE") {
    if (!doc.shares.some((s) => s.id === m[2])) return fail(404, "This share was not found or is already revoked.");
    doc.shares = doc.shares.filter((s) => s.id !== m[2]);
    save(db);
    return ok();
  }
  if (method === "PATCH") {
    doc.remind = j.remind === true;
    save(db);
    return ok();
  }
  if (method === "DELETE") {
    await files("readwrite", (s) => s.delete(doc.id));
    db.docs[me.email] = list.filter((d) => d !== doc);
    save(db);
    return ok();
  }
  return fail(404, "Not found.");
}

/** Same contract as the old fetch('/api' + path): a status and a JSON body, never a thrown error. */
export async function request(path: string, opt: { method?: string; body?: unknown } = {}): Promise<Res> {
  try {
    return await route(path, (opt.method ?? "GET").toUpperCase(), opt.body);
  } catch (e) {
    const full = e instanceof DOMException && e.name === "QuotaExceededError";
    return fail(500, full ? "This browser's storage is full. Remove a document first." : "Something went wrong. Try again.");
  }
}

/** The original file and a download name that keeps its real extension. */
async function download(id: string) {
  const db = load();
  const doc = db.session ? db.docs[db.session]?.find((d) => d.id === id) : undefined;
  if (!doc) throw new Error("Document not found.");
  const blob = await files<Blob | undefined>("readonly", (s) => s.get(id));
  if (!blob) throw new Error("This file is no longer stored in this browser.");
  const ext = EXT[doc.mimeType] ?? "";
  return { blob, filename: doc.name.toLowerCase().endsWith(ext) ? doc.name : doc.name + ext };
}

/** The signed-in account's dashboard data (cases, triage reports, bookings, settings), or null when signed out. */
function dash() {
  const db = load();
  return db.session ? (db.dash[db.session] ?? null) : null;
}

function saveDash(value: unknown) {
  const db = load();
  if (!db.session) return;
  db.dash[db.session] = value;
  save(db);
}

/** Exposes the store to the legacy script as window.leDB. Call before app.js loads. */
export function installLocalDb() {
  Object.assign(window, {
    leDB: { request, download, dash, saveDash, advocates: () => load().catalog.advocates, triage: () => load().catalog.triage },
  });
}
