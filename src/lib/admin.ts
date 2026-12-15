import "server-only";
import { notFound } from "next/navigation";
import { requireUser } from "./session";

/**
 * Call at the top of every admin page and every admin action. Anyone who is
 * not an administrator gets a plain "not found", so the area stays hidden.
 */
export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "ADMIN") notFound();
  return user;
}
