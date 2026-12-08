import { ZodError } from "zod";

/** An error whose message is safe to show to the user as is. */
export class AppError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** JSON error with a message the UI can show as is. */
export const fail = (status: number, error: string) => Response.json({ error }, { status });

/** Runs a route body and turns known errors into JSON. Unknown errors are logged, never sent to the browser. */
export async function handle(run: () => Promise<Response>) {
  try {
    return await run();
  } catch (e) {
    if (e instanceof AppError) return fail(e.status, e.message);
    if (e instanceof ZodError) return fail(400, e.issues[0]?.message ?? "Check the form and try again.");
    if (e instanceof SyntaxError) return fail(400, "The request could not be read.");
    console.error("[Le-Insure API]", e);
    return fail(500, "Something went wrong on our side. Try again in a moment.");
  }
}
