import { verifyInput, verifyOtp } from "@/modules/auth/service";
import { handle } from "@/shared/http";
import { publicUser, startSession } from "@/shared/session";

/** Step 2 of registration: check the OTP, then sign the user in. */
export const POST = (req: Request) =>
  handle(async () => {
    const input = verifyInput.parse(await req.json());
    const user = await verifyOtp(input);
    await startSession(user.id, input.remember);
    return Response.json({ user: publicUser(user) });
  });
