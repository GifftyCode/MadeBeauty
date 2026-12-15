import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

/** Render inside Suspense: it reads the session cookie. */
export async function RedirectIfSignedIn() {
  if (await getCurrentUser()) redirect("/account");
  return null;
}
