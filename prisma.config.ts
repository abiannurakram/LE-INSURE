import { existsSync } from "node:fs";
import { defineConfig } from "prisma/config";

// The Prisma CLI does not read .env by itself; Node's built-in loader does.
if (existsSync(".env")) process.loadEnvFile(".env");

export default defineConfig({
  schema: "db/schema.prisma",
  migrations: { path: "db/migrations" },
  // Not env(): it throws when unset, which breaks `prisma generate` (postinstall) on CI/Vercel. Migrate still needs it.
  // Neon on Vercel: migrations need the direct (unpooled) connection.
  // On Vercel the integration names them LE_INSURE_NEON_DATABASE_DATABASE_URL(_UNPOOLED).
  datasource: {
    url:
      process.env.DATABASE_URL_UNPOOLED ??
      process.env.LE_INSURE_NEON_DATABASE_DATABASE_URL_UNPOOLED ??
      process.env.DATABASE_URL ??
      process.env.LE_INSURE_NEON_DATABASE_DATABASE_URL ??
      "",
  },
});
