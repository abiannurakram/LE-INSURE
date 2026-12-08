import { handle } from "@/shared/http";
import { endSession } from "@/shared/session";

export const POST = () =>
  handle(async () => {
    await endSession();
    return Response.json({ ok: true });
  });
