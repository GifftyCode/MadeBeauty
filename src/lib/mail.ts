import "server-only";
import { mkdir, writeFile } from "node:fs/promises";
import nodemailer, { type SendMailOptions } from "nodemailer";
import { siteConfig } from "@/config/site";

/**
 * Sends through the SMTP account in SMTP_URL (any provider works). Without it,
 * messages are saved as files in .mail-outbox during development, and logged
 * as an error in production so the missing setup is noticed.
 */
const transport = process.env.SMTP_URL
  ? nodemailer.createTransport(process.env.SMTP_URL)
  : nodemailer.createTransport({ streamTransport: true, buffer: true });

export const adminEmail = process.env.ADMIN_NOTIFY_EMAIL ?? siteConfig.email;
const from = process.env.MAIL_FROM ?? `${siteConfig.name} <${siteConfig.email}>`;

/** Never throws: a failed email must not undo a booking. */
export async function sendMail(message: SendMailOptions) {
  try {
    if (!process.env.SMTP_URL && process.env.NODE_ENV === "production") {
      console.error("Email is not configured (SMTP_URL). Not sent:", message.subject);
      return false;
    }
    const info = await transport.sendMail({ from, ...message });
    if (!process.env.SMTP_URL) {
      await mkdir(".mail-outbox", { recursive: true });
      const name = `${Date.now()}-${String(message.to).replace(/\W+/g, "_")}.eml`;
      await writeFile(`.mail-outbox/${name}`, (info as unknown as { message: Buffer }).message);
    }
    return true;
  } catch (error) {
    console.error("Email failed:", message.subject, error);
    return false;
  }
}
