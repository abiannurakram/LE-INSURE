import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { db } from "./db";
import { AppError } from "./http";

const COOKIE = "li_session";
const DAY = 24 * 60 * 60;

function secret() {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 32) throw new Error("JWT_SECRET is missing or shorter than 32 characters (see .env.example)");
  return new TextEncoder().encode(s);
}

/** Starts a session: a signed JWT in an httpOnly cookie (tech-stack.md). */
export async function startSession(userId: string, remember: boolean) {
  const maxAge = remember ? 30 * DAY : DAY;
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${maxAge}s`)
    .sign(secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

/** The signed-in, verified user, or null. */
export async function currentUser() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    const user = await db.user.findUnique({ where: { id: String(payload.sub) } });
    return user?.contactVerifiedAt ? user : null;
  } catch {
    return null; // expired or tampered token = signed out
  }
}

/** The signed-in user, or a 401 the UI turns into "log in again". */
export async function requireUser() {
  const user = await currentUser();
  if (!user) throw new AppError(401, "Your session has ended. Log in again.");
  return user;
}

/** Public fields only: never send hashes to the browser. */
export const publicUser = (u: { name: string; email: string; phone: string; createdAt: Date }) => ({
  name: u.name,
  email: u.email,
  phone: u.phone,
  since: u.createdAt.toISOString(),
});
