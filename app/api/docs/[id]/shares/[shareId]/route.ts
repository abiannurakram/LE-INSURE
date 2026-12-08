import { revokeShare } from "@/modules/docs/service";
import { handle } from "@/shared/http";
import { requireUser } from "@/shared/session";

/** Revoke a share (Account & Security > Privacy). */
export const DELETE = (_req: Request, ctx: RouteContext<"/api/docs/[id]/shares/[shareId]">) =>
  handle(async () => {
    const user = await requireUser();
    const { id, shareId } = await ctx.params;
    await revokeShare(user.id, id, shareId);
    return Response.json({ ok: true });
  });
