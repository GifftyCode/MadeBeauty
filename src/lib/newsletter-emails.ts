import "server-only";
import { siteConfig } from "@/config/site";
import { layout } from "./booking-emails";
import { sendMail } from "./mail";

export const unsubscribeUrl = (token: string) =>
  `${siteConfig.url}/unsubscribe?token=${token}`;

export async function sendWelcome(email: string, token: string) {
  const link = unsubscribeUrl(token);
  const intro = "Thank you for joining us. You will hear from us now and then with skin tips, new treatments and offers.";
  await sendMail({
    to: email,
    subject: `Welcome to ${siteConfig.name}`,
    headers: { "List-Unsubscribe": `<${link}>` },
    html: layout({
      heading: "You're on the list",
      intro,
      rows: [],
      button: { label: "Explore our treatments", href: `${siteConfig.url}/services` },
      footer: `If this was not you, or you change your mind, unsubscribe here: ${link}`,
    }),
    text: `${intro}\n\nIf this was not you, or you change your mind, unsubscribe here: ${link}`,
  });
}
