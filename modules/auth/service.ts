// auth · product/auth (us1-register, us2-login, dt1/dt2). Passwords and OTP codes are stored as bcrypt hashes only.
import bcrypt from "bcryptjs";
import { randomInt } from "node:crypto";
import { z } from "zod";
import { db } from "@/shared/db";
import { AppError as AuthError } from "@/shared/http";

const OTP_TTL_MS = 10 * 60 * 1000;
const OTP_MAX_ATTEMPTS = 5;
const OTP_RESEND_MS = 30 * 1000;
// Spends the same bcrypt time when the email is unknown, so timing does not reveal which emails exist.
const DUMMY_HASH = bcrypt.hashSync("le-insure-timing-guard", 10);

const email = z.string().trim().toLowerCase().pipe(z.email().max(200));
const channel = z.enum(["email", "sms"]);

export const registerInput = z.object({
  name: z.string().trim().min(2).max(100),
  email,
  phone: z.string().regex(/^8\d{8,11}$/, "Enter an Indonesian mobile number, like 812 3456 7890."),
  password: z.string().min(8).max(200),
  terms: z.literal(true),
  channel: channel.default("email"),
});
export const otpInput = z.object({ email, channel: channel.default("email") });
export const verifyInput = z.object({ email, code: z.string().regex(/^\d{6}$/), remember: z.boolean().default(true) });
export const loginInput = z.object({ email, password: z.string().min(1).max(200), remember: z.boolean().default(false) });

/** Creates (or refreshes an unverified) account and sends the first OTP. */
export async function register(input: z.infer<typeof registerInput>) {
  const byEmail = await db.user.findUnique({ where: { email: input.email } });
  if (byEmail?.contactVerifiedAt) throw new AuthError(409, "An account with this email already exists. Log in instead.");
  const byPhone = await db.user.findUnique({ where: { phone: input.phone } });
  if (byPhone && byPhone.id !== byEmail?.id) {
    if (byPhone.contactVerifiedAt) throw new AuthError(409, "This phone number is already used by another account.");
    await db.user.delete({ where: { id: byPhone.id } }); // stale, never-verified sign-up
  }
  const data = {
    name: input.name,
    email: input.email,
    phone: input.phone,
    passwordHash: await bcrypt.hash(input.password, 12),
    termsAcceptedAt: new Date(),
  };
  const user = byEmail
    ? await db.user.update({ where: { id: byEmail.id }, data })
    : await db.user.create({ data });
  return issueOtp(user.id, input.channel, true);
}

/** Sends a new OTP (rate limited). Returns the code only so the caller can show it in preview mode. */
export async function issueOtp(userId: string, ch: "email" | "sms", skipRateLimit = false) {
  const last = await db.otpCode.findFirst({ where: { userId }, orderBy: { createdAt: "desc" } });
  if (!skipRateLimit && last && Date.now() - last.createdAt.getTime() < OTP_RESEND_MS)
    throw new AuthError(429, "Wait 30 seconds before asking for a new code.");
  await db.otpCode.updateMany({ where: { userId, usedAt: null }, data: { usedAt: new Date() } });
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await db.otpCode.create({
    data: { userId, channel: ch, codeHash: await bcrypt.hash(code, 10), expiresAt: new Date(Date.now() + OTP_TTL_MS) },
  });
  // shortcut: no email/SMS vendor yet (status.md); the code goes to the server log, connect a vendor before launch.
  if (process.env.OTP_PREVIEW === "true") console.info(`[Le-Insure OTP preview] ${ch} code for user ${userId}: ${code}`);
  return { code };
}

export async function resendOtp(input: z.infer<typeof otpInput>) {
  const user = await db.user.findUnique({ where: { email: input.email } });
  if (!user || user.contactVerifiedAt) throw new AuthError(404, "Start the registration again.");
  return issueOtp(user.id, input.channel);
}

/** Checks the OTP and marks the account as verified. */
export async function verifyOtp(input: z.infer<typeof verifyInput>) {
  const user = await db.user.findUnique({ where: { email: input.email } });
  // shortcut: testing-only master OTP, 123456 unless OTP_MASTER_CODE says otherwise. Set OTP_MASTER_CODE="" to turn it off before real users sign up.
  const master = process.env.OTP_MASTER_CODE ?? "123456";
  if (user && master && input.code === master) {
    await db.otpCode.updateMany({ where: { userId: user.id, usedAt: null }, data: { usedAt: new Date() } });
    return db.user.update({ where: { id: user.id }, data: { contactVerifiedAt: new Date() } });
  }
  const otp = user && (await db.otpCode.findFirst({ where: { userId: user.id, usedAt: null }, orderBy: { createdAt: "desc" } }));
  if (!user || !otp || otp.expiresAt < new Date()) throw new AuthError(400, "This code has expired. Ask for a new code.");
  if (otp.attempts >= OTP_MAX_ATTEMPTS) throw new AuthError(429, "Too many wrong codes. Ask for a new code.");
  if (!(await bcrypt.compare(input.code, otp.codeHash))) {
    await db.otpCode.update({ where: { id: otp.id }, data: { attempts: { increment: 1 } } });
    throw new AuthError(400, "That code doesn't match. Check it and try again.");
  }
  await db.otpCode.update({ where: { id: otp.id }, data: { usedAt: new Date() } });
  return db.user.update({ where: { id: user.id }, data: { contactVerifiedAt: new Date() } });
}

export async function login(input: z.infer<typeof loginInput>) {
  const user = await db.user.findUnique({ where: { email: input.email } });
  const ok = await bcrypt.compare(input.password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !ok) throw new AuthError(401, "Email or password is incorrect.");
  if (!user.contactVerifiedAt)
    throw new AuthError(403, "Verify your account first. Register again with the same email to get a new code.");
  return user;
}

/** UU PDP right to erasure: removes the account and, by cascade, its documents (files live in the rows). */
export async function deleteAccount(userId: string) {
  await db.user.delete({ where: { id: userId } });
}
