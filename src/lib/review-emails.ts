import "server-only";
import type { Booking, Review } from "@/generated/prisma/client";
import { siteConfig } from "@/config/site";
import { layout, manageUrl } from "./booking-emails";
import { adminEmail, sendMail } from "./mail";

export async function sendReviewInvite(b: Booking) {
  const link = `${manageUrl(b)}#review`;
  const first = b.name.split(" ")[0];
  const intro = `We hope you enjoyed your ${b.treatmentName}. Would you tell us how it went? It takes a minute, and you choose whether it can be shown on our website.`;
  await sendMail({
    to: b.email,
    subject: `How was your visit to ${siteConfig.name}?`,
    html: layout({
      heading: `Thank you for coming in, ${first}`,
      intro,
      rows: [],
      button: { label: "Leave a review", href: link },
      footer: "You will only get this email once for this visit.",
    }),
    text: `Thank you for coming in, ${first}.\n\n${intro}\n\nLeave a review: ${link}`,
  });
}

export async function sendAdminNewReview(review: Review) {
  const link = `${siteConfig.url}/admin/reviews`;
  await sendMail({
    to: adminEmail,
    subject: `New review: ${review.rating} out of 5`,
    html: layout({
      heading: "New review",
      intro: review.text,
      rows: [
        ["From", review.displayName],
        ["Rating", `${review.rating} out of 5`],
        ["Website", review.canPublish ? "Allowed, waiting for your approval" : "Private feedback for you only"],
      ],
      button: { label: "Open reviews", href: link },
    }),
    text: `New review from ${review.displayName}, ${review.rating} out of 5.\n\n${review.text}\n\n${link}`,
  });
}
