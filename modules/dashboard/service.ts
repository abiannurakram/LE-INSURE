// dashboard · product/dashboard. The dashboard data (cases, triage reports, bookings, settings) of one account.
import { db } from "@/shared/db";
import { AppError } from "@/shared/http";
import type { Prisma } from "@/db/generated/client";

const MAX_BYTES = 512 * 1024;

export async function getDash(userId: string) {
  return (await db.dashboard.findUnique({ where: { userId } }))?.data ?? null;
}

export async function saveDash(userId: string, raw: string) {
  if (raw.length > MAX_BYTES) throw new AppError(413, "Your dashboard data is too large to save.");
  const data = JSON.parse(raw) as Prisma.InputJsonValue;
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new AppError(400, "The request could not be read.");
  await db.dashboard.upsert({ where: { userId }, create: { userId, data }, update: { data } });
}
