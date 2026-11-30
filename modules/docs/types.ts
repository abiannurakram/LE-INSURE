// docs · document types for LE-DOCS. One source for the upload screen (GET /api/docs/types) and the server checks.
//
// photo: true  -> must be a photo (JPG/PNG/WEBP); the upload screen shows a frame with the document's shape,
//                 and the server reads the text (OCR) and rejects the file unless every `rules` group matches.
// ratio        -> frame width / height, from the real document size (KTP = ID-1 card 85.6 x 54 mm, etc.)
// rules        -> groups of words, compared after removing spaces and punctuation; each group needs one hit.
// shortcut: keyword OCR stops the wrong document type, it does not prove a document is genuine. Use the e-KYC vendor for that (status.md).

export type DocType = {
  label: string;
  category: "personal" | "family" | "property" | "contracts" | "insurance";
  photo: boolean;
  ratio?: number;
  expiry?: boolean; // ask for an expiry date (drives the reminders)
  hint?: string;
  rules?: string[][];
};

const ID1 = 85.6 / 54; // KTP, SIM, NPWP, BPJS card
const A4P = 210 / 297; // portrait pages

export const DOC_TYPES: Record<string, DocType> = {
  ktp: {
    label: "KTP (ID card)", category: "personal", photo: true, ratio: ID1,
    hint: "Front side of your e-KTP, all four corners inside the frame.",
    rules: [["NIK"], ["PROVINSI", "KABUPATEN", "KOTA", "KECAMATAN"]],
  },
  kk: {
    label: "Kartu Keluarga (KK)", category: "personal", photo: true, ratio: 330 / 215,
    hint: "The whole family card, lying flat.",
    rules: [["KARTUKELUARGA"]],
  },
  paspor: {
    label: "Passport", category: "personal", photo: true, ratio: 125 / 88, expiry: true,
    hint: "The photo page, including the two lines of code at the bottom.",
    rules: [["PASPOR", "PASSPORT"], ["INDONESIA", "IDN"]],
  },
  sim: {
    label: "Driving licence (SIM)", category: "personal", photo: true, ratio: ID1, expiry: true,
    hint: "Front side of your SIM card.",
    rules: [["SURATIZINMENGEMUDI", "DRIVINGLICENSE", "DRIVINGLICENCE"]],
  },
  npwp: {
    label: "NPWP card", category: "personal", photo: true, ratio: ID1,
    hint: "Front side of your NPWP card.",
    rules: [["NPWP", "NOMORPOKOKWAJIBPAJAK"]],
  },
  akta_lahir: {
    label: "Birth certificate (akta kelahiran)", category: "family", photo: true, ratio: A4P,
    hint: "The whole certificate page.",
    rules: [["KELAHIRAN"], ["AKTA", "KUTIPAN", "PENCATATANSIPIL"]],
  },
  buku_nikah: {
    label: "Marriage book (buku nikah)", category: "family", photo: true, ratio: 148 / 210,
    hint: "The page with the marriage details.",
    rules: [["NIKAH", "PERKAWINAN"], ["AKTA", "KUTIPAN", "BUKU", "KUA", "KANTORURUSANAGAMA"]],
  },
  sertifikat: {
    label: "Land certificate (SHM)", category: "property", photo: true, ratio: A4P,
    hint: "The first page of the certificate.",
    rules: [["SERTIPIKAT", "SERTIFIKAT", "BUKUTANAH"], ["TANAH", "HAKMILIK", "PERTANAHAN", "BPN"]],
  },
  bpkb: {
    label: "Vehicle ownership book (BPKB)", category: "property", photo: true, ratio: 120 / 170,
    hint: "The page with the owner and vehicle details.",
    rules: [["BPKB", "BUKUPEMILIKKENDARAANBERMOTOR", "PEMILIKKENDARAAN"]],
  },
  bpjs: {
    label: "BPJS card", category: "insurance", photo: true, ratio: ID1,
    hint: "Front side of your BPJS card.",
    rules: [["BPJS"]],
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
