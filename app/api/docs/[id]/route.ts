import { deleteDoc, downloadDoc, remindInput, setRemind } from "@/modules/docs/service";
import { handle } from "@/shared/http";
import { requireUser } from "@/shared/session";

/** Download the original file (decrypted), with its real type and extension. */
export const GET = (_req: Request, ctx: RouteContext<"/api/docs/[id]">) =>
  handle(async () => {
    const user = await requireUser();
    const { data, mimeType, filename } = await downloadDoc(user.id, (await ctx.params).id);
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": mimeType,
        "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  });

/** Turn the expiry reminder on or off. */
export const PATCH = (req: Request, ctx: RouteContext<"/api/docs/[id]">) =>
  handle(async () => {
    const user = await requireUser();
    await setRemind(user.id, (await ctx.params).id, remindInput.parse(await req.json()).remind);
    return Response.json({ ok: true });
  });

export const DELETE = (_req: Request, ctx: RouteContext<"/api/docs/[id]">) =>
  handle(async () => {
    const user = await requireUser();
    await deleteDoc(user.id, (await ctx.params).id);
    return Response.json({ ok: true });
  });
