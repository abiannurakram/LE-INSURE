// Neon example: a comment form that writes straight to the Neon database (table "comments", created by a Prisma migration).
import { neon } from "@neondatabase/serverless";

export default function Page() {
  async function create(formData: FormData) {
    "use server";
    // Connect to the Neon database
    const sql = neon(`${process.env.DATABASE_URL}`);
    // Anyone can post this form, so check the input before it reaches the database.
    const comment = String(formData.get("comment") ?? "").trim().slice(0, 1000);
    if (!comment) return;
    // Insert the comment from the form into the Postgres database (driver v1 uses sql.query for $1 parameters)
    await sql.query("INSERT INTO comments (comment) VALUES ($1)", [comment]);
  }

  return (
    <form action={create}>
      <input type="text" placeholder="write a comment" name="comment" />
      <button type="submit">Submit</button>
    </form>
  );
}
