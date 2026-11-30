import { DOC_TYPES } from "@/modules/docs/types";

/** Document types with their frame shape, for the upload screen. The OCR rules stay on the server. */
export const GET = () =>
  Response.json(
    Object.fromEntries(
      Object.entries(DOC_TYPES).map(([id, t]) => [
        id,
        { label: t.label, category: t.category, photo: t.photo, ratio: t.ratio, expiry: Boolean(t.expiry), hint: t.hint },
      ]),
    ),
  );
