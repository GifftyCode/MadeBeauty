"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { sendPasswordResetEmail, sendVerificationEmail } from "@/lib/auth-emails";
import { consumeAuthToken, createAuthToken } from "@/lib/auth-tokens";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { getCurrentUser } from "@/lib/session";
import { checkEmail, checkPassword, text, type FormState } from "@/lib/validation";

const SAME_ANSWER =
  "If an account exists for that email, we have sent a link to reset the password. It works for 1 hour.";

/** Always gives the same answer, so nobody can use it to find out who has an account. */
export async function requestPasswordReset(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const email = text(data, "email").toLowerCase();
  const problem = checkEmail(email);
  if (problem) return { errors: { email: problem }, values: { email } };

  const user = await db.user.findUnique({
    where: { email },
    select: { id: true, name: true, email: true },
  });
  if (user) {
    // One link every two minutes at most, so this cannot be used to flood an inbox.
    const recent = await db.authToken.count({
      where: {
        userId: user.id,
        type: "RESET_PASSWORD",
        createdAt: { gt: new Date(Date.now() - 2 * 60 * 1000) },
      },
    });
    if (!recent) {
      const token = await createAuthToken(user.id, "RESET_PASSWORD");
      after(() => sendPasswordResetEmail(user, token));
    }
  }
  return { success: true, message: SAME_ANSWER };
}

export async function resetPassword(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const password = String(data.get("password") ?? "");
  const problem = checkPassword(password);
  if (problem) return { errors: { password: problem } };

  const userId = await consumeAuthToken(text(data, "token"), "RESET_PASSWORD");
  if (!userId) {
    return { message: "This link has expired or was already used. Please ask for a new one." };
  }

  await db.$transaction([
    db.user.update({
      where: { id: userId },
      data: { passwordHash: await hashPassword(password), failedLogins: 0, lockedUntil: null },
    }),
    // Signs the account out everywhere, and cancels any other reset links.
    db.session.deleteMany({ where: { userId } }),
    db.authToken.updateMany({
      where: { userId, type: "RESET_PASSWORD", usedAt: null },
      data: { usedAt: new Date() },
    }),
  ]);
  return { success: true, message: "Your password has been changed. You can now sign in." };
}

/** Confirms the email. Done from a button, so email scanners that open links cannot use it up. */
export async function confirmEmail(data: FormData) {
  const userId = await consumeAuthToken(text(data, "token"), "VERIFY_EMAIL");
  if (!userId) redirect("/verify-email?status=invalid");
  await db.user.update({ where: { id: userId }, data: { emailVerifiedAt: new Date() } });
  redirect("/verify-email?status=done");
}

export async function resendVerification(): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { message: "Please sign in first." };
  if (user.emailVerifiedAt) return { success: true, message: "Your email is already confirmed." };

  const recent = await db.authToken.count({
    where: {
      userId: user.id,
      type: "VERIFY_EMAIL",
      createdAt: { gt: new Date(Date.now() - 2 * 60 * 1000) },
    },
  });
  if (recent) return { message: "We sent one a moment ago. Please check your inbox." };

  const token = await createAuthToken(user.id, "VERIFY_EMAIL");
  after(() => sendVerificationEmail(user, token));
  return { success: true, message: "We have sent you a new link." };
}
