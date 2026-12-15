import "server-only";
import { siteConfig } from "@/config/site";
import { layout } from "./booking-emails";
import { sendMail } from "./mail";

type Person = { name: string; email: string };

export async function sendVerificationEmail(user: Person, token: string) {
  const link = `${siteConfig.url}/verify-email?token=${token}`;
  await sendMail({
    to: user.email,
    subject: `Confirm your email for ${siteConfig.name}`,
    html: layout({
      heading: `Welcome, ${user.name.split(" ")[0]}`,
      intro: "Please confirm your email address so we can reach you about your appointments and orders.",
      rows: [],
      button: { label: "Confirm my email", href: link },
      footer: "This link works for 24 hours. If you did not create an account, you can ignore this email.",
    }),
    text: `Welcome, ${user.name.split(" ")[0]}.\n\nConfirm your email: ${link}\n\nThis link works for 24 hours. If you did not create an account, ignore this email.`,
  });
}

export async function sendPasswordResetEmail(user: Person, token: string) {
  const link = `${siteConfig.url}/reset-password?token=${token}`;
  await sendMail({
    to: user.email,
    subject: `Reset your ${siteConfig.name} password`,
    html: layout({
      heading: "Reset your password",
      intro: "We received a request to reset your password. Use the button below to choose a new one.",
      rows: [],
      button: { label: "Choose a new password", href: link },
      footer: "This link works for 1 hour and can be used once. If you did not ask for this, you can ignore this email and your password stays the same.",
    }),
    text: `Reset your password: ${link}\n\nThis link works for 1 hour. If you did not ask for this, ignore this email.`,
  });
}
