import { listDocs, uploadDoc, uploadInput } from "@/modules/docs/service";
import { AppError, handle } from "@/shared/http";
import { requireUser } from "@/shared/session";

// OCR reads a photo up to three times (0°, 90°, 270°); the first call also downloads the language data.
export const maxDuration = 60;

export const GET = () =>
  handle(async () => {
    const user = await requireUser();
    return Response.json({ docs: await listDocs(user.id) });
  });

/** Upload: multipart form with `file`, `docType`, optional `name` and `expiresAt` (YYYY-MM-DD). */
export const POST = (req: Request) =>
  handle(async () => {
    const user = await requireUser();
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) throw new AppError(400, "Choose a file to upload.");
    const input = uploadInput.parse({
      docType: form.get("docType"),
      name: form.get("name") ?? undefined,
      expiresAt: form.get("expiresAt") ?? undefined,
    });
    return Response.json({ doc: await uploadDoc(user.id, input, file) }, { status: 201 });
  });
