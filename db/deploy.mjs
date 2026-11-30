// Vercel build step: apply migrations when a database is connected. Without one the site still deploys,
// but sign-up fails until Neon is connected (Vercel > Storage) and the project is redeployed.
import { execSync } from "node:child_process";

if (process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL) {
  execSync("prisma migrate deploy", { stdio: "inherit" }); // a real migration error still fails the build
} else {
  console.warn("WARNING: DATABASE_URL is not set, skipped `prisma migrate deploy`. Connect Neon in Vercel > Storage, then redeploy.");
}
