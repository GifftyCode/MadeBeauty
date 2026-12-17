"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { sendWelcome } from "@/lib/newsletter-emails";
import { checkEmail, text, type FormState } from "@/lib/validation";

// The same answer for a new and an existing address, so the box cannot be
// used to find out who is on the list.
const DONE = "Thank you, you're on the list.";
const MAX_PER_HOUR = 100;

export async function subscribe(_state: FormState, data: FormData): Promise<FormState> {
  if (text(data, "website")) return { success: true, message: DONE };
  const email = text(data, "email").toLowerCase();
  const problem = checkEmail(email);
  if (problem) return { message: problem };

  try {
    const recent = await db.subscriber.count({
      where: { createdAt: { gt: new Date(Date.now() - 60 * 60 * 1000) } },
    });
    if (recent >= MAX_PER_HOUR) return { message: "We are very busy just now. Please try again later." };

    const token = randomBytes(24).toString("base64url");
    // Only a new row is returned, so an address is welcomed once.
    const created = await db.subscriber.createManyAndReturn({
      data: [{ email, token }],
      skipDuplicates: true,
    });
    if (created.length) after(() => sendWelcome(email, token));
  } catch (error) {
    console.error(error);
    return { message: "That did not work. Please try again." };
  }
  return { success: true, message: DONE };
}

/** Done from a button, so email scanners that open links cannot unsubscribe people. */
export async function unsubscribe(data: FormData) {
  const token = text(data, "token");
  if (token) await db.subscriber.deleteMany({ where: { token } });
  redirect("/unsubscribe?status=done");
}

export async function removeSubscriber(data: FormData) {
  await requireAdmin();
  await db.subscriber.deleteMany({ where: { id: text(data, "id") } });
  revalidatePath("/admin/subscribers");
}
