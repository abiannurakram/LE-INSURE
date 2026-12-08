import { docOcr } from "@/modules/docs/service";
import { handle } from "@/shared/http";
import { requireUser } from "@/shared/session";

/** The fields OCR read from the document photo (decrypted for the owner only). */
export const GET = (_req: Request, ctx: RouteContext<"/api/docs/[id]/ocr">) =>
  handle(async () => {
    const user = await requireUser();
    return Response.json(await docOcr(user.id, (await ctx.params).id), { headers: { "Cache-Control": "private, no-store" } });
  });
