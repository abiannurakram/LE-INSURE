import { deleteAccount } from "@/modules/auth/service";
import { handle } from "@/shared/http";
import { endSession, publicUser, requireUser } from "@/shared/session";

/** Who is signed in (the app calls this on load). */
export const GET = () => handle(async () => Response.json({ user: publicUser(await requireUser()) }));

/** Deletes the account, all its documents and their encrypted files. */
export const DELETE = () =>
  handle(async () => {
    const user = await requireUser();
    await deleteAccount(user.id);
    await endSession();
    return Response.json({ ok: true });
  });
