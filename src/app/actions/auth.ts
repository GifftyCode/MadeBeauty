"use server";

import { redirect } from "next/navigation";
import { after } from "next/server";
import { sendVerificationEmail } from "@/lib/auth-emails";
import { createAuthToken } from "@/lib/auth-tokens";
import { db } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession, destroySession } from "@/lib/session";
import {
  checkEmail,
  checkName,
  checkPassword,
  checkPhone,
  collectErrors,
  text,
  type FormState,
} from "@/lib/validation";

const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;
const unavailable =
  "We could not reach the account service. Please try again shortly.";
const refused = `Email or password is incorrect. After ${MAX_ATTEMPTS} failed attempts, sign-in pauses for 15 minutes.`;

export async function register(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const name = text(data, "name");
  const email = text(data, "email").toLowerCase();
  const phone = text(data, "phone");
  const password = String(data.get("password") ?? "");
  const marketing = data.get("marketing") === "on";
  const values = { name, email, phone, marketing: marketing ? "on" : "" };

  const errors = collectErrors({
    name: checkName(name),
    email: checkEmail(email),
    phone: checkPhone(phone),
    password: checkPassword(password),
    terms: data.get("terms")
      ? undefined
      : "Please accept the terms to continue.",
  });
  if (errors) return { errors, values };

  const taken = {
    errors: { email: "An account with this email already exists." },
    values,
  };

  try {
    if (await db.user.findUnique({ where: { email }, select: { id: true } })) {
      return taken;
    }
    const now = new Date();
    const user = await db.user.create({
      data: {
        name,
        email,
        phone,
        passwordHash: await hashPassword(password),
        termsAcceptedAt: now,
        marketingConsent: marketing,
        marketingConsentAt: marketing ? now : null,
      },
      select: { id: true },
    });
    await createSession(user.id);
    const token = await createAuthToken(user.id, "VERIFY_EMAIL");
    after(() => sendVerificationEmail({ name, email }, token));
  } catch (error) {
    // Two sign-ups with one email at the same moment.
    if ((error as { code?: string }).code === "P2002") return taken;
    console.error(error);
    return { message: unavailable, values };
  }

  redirect("/account");
}

export async function login(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const email = text(data, "email").toLowerCase();
  const password = String(data.get("password") ?? "");
  const values = { email };
  if (!email || !password || password.length > 128) {
    return { message: refused, values };
  }

  try {
    const user = await db.user.findUnique({ where: { email } });
    if (!user) {
      // Take as long as a real check, so timing does not reveal accounts.
      await hashPassword(password);
      return { message: refused, values };
    }
    if (user.lockedUntil && user.lockedUntil > new Date()) {
      await hashPassword(password);
      return { message: refused, values };
    }
    if (!(await verifyPassword(password, user.passwordHash))) {
      const { failedLogins } = await db.user.update({
        where: { id: user.id },
        data: { failedLogins: { increment: 1 } },
        select: { failedLogins: true },
      });
      if (failedLogins >= MAX_ATTEMPTS) {
        await db.user.update({
          where: { id: user.id },
          data: {
            failedLogins: 0,
            lockedUntil: new Date(Date.now() + LOCK_MS),
          },
        });
      }
      return { message: refused, values };
    }

    await db.user.update({
      where: { id: user.id },
      data: { failedLogins: 0, lockedUntil: null },
    });
    await db.session.deleteMany({
      where: { userId: user.id, expiresAt: { lt: new Date() } },
    });
    await createSession(user.id);
  } catch (error) {
    console.error(error);
    return { message: unavailable, values };
  }

  redirect("/account");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}
