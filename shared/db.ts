import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@/db/generated/client";

// One client per process; dev hot reload would otherwise open a new connection on every edit.
const g = globalThis as unknown as { prisma?: PrismaClient };

export const db =
  g.prisma ??
  new PrismaClient({
    adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL ?? "file:./db/dev.db" }),
    // LE-DOCS ciphertext is only loaded where a query asks for it (download), never in lists.
    omit: { document: { data: true } },
  });

if (process.env.NODE_ENV !== "production") g.prisma = db;
