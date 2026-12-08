// The browser side of the Le-Insure API (app/api, data in Neon Postgres). The legacy app (public/le-insure/app.js)
// talks to it through window.leDB, so its screens did not change when storage moved from the browser to the server.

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
const TRIAGE = [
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

type Res = { status: number; data: Record<string, unknown> };

// app.js reads the dashboard synchronously, so it is loaded once at sign-in and kept here.
let dashCache: unknown = null;
let saving: Promise<unknown> = Promise.resolve();

/** fetch('/api' + path) with a status and a JSON body; never throws, so app.js can show the error message. */
async function request(path: string, opt: { method?: string; body?: unknown } = {}): Promise<Res> {
  const method = (opt.method ?? "GET").toUpperCase();
  const { body } = opt;
  const form = body instanceof FormData;
  try {
    const r = await fetch("/api" + path, {
      method,
      headers: body !== undefined && !form ? { "Content-Type": "application/json" } : undefined,
      body: body === undefined ? undefined : form ? body : JSON.stringify(body),
    });
    const data = await r.json().catch(() => ({ error: "Something went wrong on our side. Try again in a moment." }));
    const signedIn = r.ok && ((path === "/auth/me" && method === "GET") || path === "/auth/login" || path === "/auth/verify");
    if (signedIn) dashCache = (await fetch("/api/dash").then((x) => x.json()).catch(() => ({}))).dash ?? null;
    if (path === "/auth/logout" || (path === "/auth/me" && method === "DELETE") || r.status === 401) dashCache = null;
    return { status: r.status, data };
  } catch {
    return { status: 503, data: { error: "No connection. Check your internet and try again." } };
  }
}

/** The original file and its download name, from the Content-Disposition header. */
async function download(id: string) {
  const r = await fetch(`/api/docs/${encodeURIComponent(id)}`);
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error ?? "The download failed. Try again.");
  const cd = r.headers.get("Content-Disposition") ?? "";
  const filename = decodeURIComponent(cd.match(/filename\*=UTF-8''([^;]+)/)?.[1] ?? "document");
  return { blob: await r.blob(), filename };
}

/** Saves in order, so an older save can never overwrite a newer one. */
function saveDash(value: unknown) {
  dashCache = value;
  const body = JSON.stringify(value);
  saving = saving.then(() => fetch("/api/dash", { method: "PUT", headers: { "Content-Type": "application/json" }, body })).catch(() => {});
}

/** Exposes the API to the legacy script as window.leDB. Call before app.js loads. */
export function installApiClient() {
  Object.assign(window, {
    leDB: { request, download, dash: () => dashCache, saveDash, advocates: () => ADVOCATES, triage: () => TRIAGE },
  });
}
