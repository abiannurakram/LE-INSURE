import { getDash, saveDash } from "@/modules/dashboard/service";
import { handle } from "@/shared/http";
import { requireUser } from "@/shared/session";

/** The signed-in account's dashboard data, or null before the first save. */
export const GET = () =>
  handle(async () => {
    const user = await requireUser();
    return Response.json({ dash: await getDash(user.id) }, { headers: { "Cache-Control": "private, no-store" } });
  });

export const PUT = (req: Request) =>
  handle(async () => {
    const user = await requireUser();
    await saveDash(user.id, await req.text());
    return Response.json({ ok: true });
  });
