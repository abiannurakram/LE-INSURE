// docs · document types for LE-DOCS: the upload screen reads them from shared/local-db.ts (path /docs/types).
//
// photo: true  -> must be a photo (JPG/PNG/WEBP); the upload screen shows a frame with the document's shape.
// ratio        -> frame width / height, from the real document size (KTP = ID-1 card 85.6 x 54 mm, etc.)

export type DocType = {
  label: string;
  category: "personal" | "family" | "property" | "contracts" | "insurance";
  photo: boolean;
  ratio?: number;
  expiry?: boolean; // ask for an expiry date (drives the reminders)
  hint?: string;
};

const ID1 = 85.6 / 54; // KTP, SIM, NPWP, BPJS card
const A4P = 210 / 297; // portrait pages

export const DOC_TYPES: Record<string, DocType> = {
  ktp: {
    label: "KTP (ID card)", category: "personal", photo: true, ratio: ID1,
    hint: "Front side of your e-KTP, all four corners inside the frame.",
  },
  kk: {
    label: "Kartu Keluarga (KK)", category: "personal", photo: true, ratio: 330 / 215,
    hint: "The whole family card, lying flat.",
  },
  paspor: {
    label: "Passport", category: "personal", photo: true, ratio: 125 / 88, expiry: true,
    hint: "The photo page, including the two lines of code at the bottom.",
  },
  sim: {
    label: "Driving licence (SIM)", category: "personal", photo: true, ratio: ID1, expiry: true,
    hint: "Front side of your SIM card.",
  },
  npwp: {
    label: "NPWP card", category: "personal", photo: true, ratio: ID1,
    hint: "Front side of your NPWP card.",
  },
  akta_lahir: {
    label: "Birth certificate (akta kelahiran)", category: "family", photo: true, ratio: A4P,
    hint: "The whole certificate page.",
  },
  buku_nikah: {
    label: "Marriage book (buku nikah)", category: "family", photo: true, ratio: 148 / 210,
    hint: "The page with the marriage details.",
  },
  sertifikat: {
    label: "Land certificate (SHM)", category: "property", photo: true, ratio: A4P,
    hint: "The first page of the certificate.",
  },
  bpkb: {
    label: "Vehicle ownership book (BPKB)", category: "property", photo: true, ratio: 120 / 170,
    hint: "The page with the owner and vehicle details.",
  },
  bpjs: {
    label: "BPJS card", category: "insurance", photo: true, ratio: ID1,
    hint: "Front side of your BPJS card.",
  },
  kontrak: {
    label: "Contract or agreement", category: "contracts", photo: false, expiry: true,
    hint: "PDF or a photo of the signed contract.",
  },
  polis: {
    label: "Insurance policy", category: "insurance", photo: false, expiry: true,
    hint: "PDF or a photo of the policy schedule.",
  },
};
