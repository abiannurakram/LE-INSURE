import { register, registerInput } from "@/modules/auth/service";
import { handle } from "@/shared/http";

/** Step 1 of registration: create the account and send the OTP. */
export const POST = (req: Request) =>
  handle(async () => {
    const { code } = await register(registerInput.parse(await req.json()));
    // shortcut: no SMS/email vendor yet, so the code is shown on screen unless OTP_PREVIEW="false". Turn off once a vendor sends it.
    return Response.json({ previewCode: process.env.OTP_PREVIEW !== "false" ? code : undefined });
  });
