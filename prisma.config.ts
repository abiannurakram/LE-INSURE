import { existsSync } from "node:fs";
import { defineConfig, env } from "prisma/config";

// The Prisma CLI does not read .env by itself; Node's built-in loader does.
if (existsSync(".env")) process.loadEnvFile(".env");

export default defineConfig({
  schema: "db/schema.prisma",
  migrations: { path: "db/migrations" },
  datasource: { url: env("DATABASE_URL") },
});
