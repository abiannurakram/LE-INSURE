import { otpInput, resendOtp } from "@/modules/auth/service";
import { handle } from "@/shared/http";

/** Sends a new OTP (also used when switching between email and SMS). */
export const POST = (req: Request) =>
  handle(async () => {
    const { code } = await resendOtp(otpInput.parse(await req.json()));
    // shortcut: no SMS/email vendor yet, so the code is shown on screen unless OTP_PREVIEW="false". Turn off once a vendor sends it.
    return Response.json({ previewCode: process.env.OTP_PREVIEW !== "false" ? code : undefined });
  });
