// Vercel build step: apply migrations when a database is connected. Without one the site still deploys,
// but sign-up fails until Neon is connected (Vercel > Storage) and the project is redeployed.
import { execSync } from "node:child_process";

const e = process.env;
if (e.DATABASE_URL_UNPOOLED || e.DATABASE_URL || e.LE_INSURE_NEON_DATABASE_DATABASE_URL_UNPOOLED || e.LE_INSURE_NEON_DATABASE_DATABASE_URL) {
  execSync("prisma migrate deploy", { stdio: "inherit" }); // a real migration error still fails the build
} else {
  console.warn("WARNING: DATABASE_URL is not set, skipped `prisma migrate deploy`. Connect Neon in Vercel > Storage, then redeploy.");
}
