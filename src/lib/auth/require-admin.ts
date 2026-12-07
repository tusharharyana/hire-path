import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, isAdminSessionCookie } from "./session";

export class AdminUnauthorizedError extends Error {
  constructor(message = "Unauthorized") {
    super(message);
    this.name = "AdminUnauthorizedError";
  }
}

export async function requireAdmin(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!isAdminSessionCookie(token)) {
    throw new AdminUnauthorizedError();
  }
}
