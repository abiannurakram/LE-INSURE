import { login, loginInput } from "@/modules/auth/service";
import { handle } from "@/shared/http";
import { publicUser, startSession } from "@/shared/session";

export const POST = (req: Request) =>
  handle(async () => {
    const input = loginInput.parse(await req.json());
    const user = await login(input);
    await startSession(user.id, input.remember);
    return Response.json({ user: publicUser(user) });
  });
