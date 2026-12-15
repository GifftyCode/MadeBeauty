"use server";

import { refresh } from "next/cache";
import { db } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession, requireUser } from "@/lib/session";
import {
  checkName,
  checkPassword,
  checkPhone,
  collectErrors,
  text,
  type FormState,
} from "@/lib/validation";

export async function updateProfile(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const name = text(data, "name");
  const phone = text(data, "phone");
  const marketing = data.get("marketing") === "on";
  const values = { name, phone, marketing: marketing ? "on" : "" };

  const errors = collectErrors({
    name: checkName(name),
    phone: checkPhone(phone),
  });
  if (errors) return { errors, values };

  await db.user.update({
    where: { id: user.id },
    data: {
      name,
      phone,
      marketingConsent: marketing,
      // Records when consent was given or withdrawn.
      marketingConsentAt:
        marketing === user.marketingConsent ? undefined : new Date(),
    },
  });
  refresh();
  return { success: true, message: "Your details are saved.", values };
}

export async function changePassword(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const current = String(data.get("current") ?? "");
  const password = String(data.get("password") ?? "");

  const errors = collectErrors({ password: checkPassword(password) });
  if (errors) return { errors };

  const record = await db.user.findUniqueOrThrow({
    where: { id: user.id },
    select: { passwordHash: true },
  });
  if (
    current.length > 128 ||
    !(await verifyPassword(current, record.passwordHash))
  ) {
    return { errors: { current: "That is not your current password." } };
  }

  await db.user.update({
    where: { id: user.id },
    data: { passwordHash: await hashPassword(password) },
  });
  // Signs out every other device, then keeps this one signed in.
  await db.session.deleteMany({ where: { userId: user.id } });
  await createSession(user.id);
  return { success: true, message: "Your password has been changed." };
}
