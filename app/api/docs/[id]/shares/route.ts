import { shareDoc, shareInput } from "@/modules/docs/service";
import { handle } from "@/shared/http";
import { requireUser } from "@/shared/session";

/** Share a document with a partner, always with an end date (dt1-le-docs.md). */
export const POST = (req: Request, ctx: RouteContext<"/api/docs/[id]/shares">) =>
  handle(async () => {
    const user = await requireUser();
    const share = await shareDoc(user.id, (await ctx.params).id, shareInput.parse(await req.json()));
    return Response.json({ share }, { status: 201 });
  });
