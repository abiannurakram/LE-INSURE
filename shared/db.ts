import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/db/generated/client";

// One client per process; dev hot reload would otherwise open a new connection on every edit.
const g = globalThis as unknown as { prisma?: PrismaClient };

export const db =
  g.prisma ??
  new PrismaClient({
    // Vercel's Neon integration on this project adds the prefix LE_INSURE_NEON_DATABASE_ to its variables.
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL ?? process.env.LE_INSURE_NEON_DATABASE_DATABASE_URL }),
    // LE-DOCS ciphertext is only loaded where a query asks for it (download), never in lists.
    omit: { document: { data: true, ocrData: true } },
  });

if (process.env.NODE_ENV !== "production") g.prisma = db;
