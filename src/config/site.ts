/**
 * Single source of truth for business details.
 * Items marked PLACEHOLDER must be confirmed by the client before launch.
 */
export const siteConfig = {
  name: "MadeBeauty Spa",
  legalName: "MadeBeauty Spa & Skin Clinic",
  tagline: "Spa, Skin Clinic & Wellness",
  description:
    "MadeBeauty Spa & Skin Clinic offers restorative massage, advanced facials, body contouring, teeth whitening and personalised skincare in a calm, private setting.",
  phones: [
    { label: "0808 567 5797", href: "tel:+2348085675797" },
    { label: "0813 217 9508", href: "tel:+2348132179508" },
  ],
  // PLACEHOLDER: confirm this number is on WhatsApp
  whatsapp: "https://wa.me/2348085675797",
  email: "hello@madebeautyspa.com", // PLACEHOLDER
  address: "Lagos, Nigeria", // PLACEHOLDER
  hours: "Mon – Sat, 10:00 AM – 6:00 PM", // Confirmed by the client; Saturday and Sunday still to confirm
  /** Set SITE_URL to the real domain when the site is deployed. */
  url: process.env.SITE_URL ?? "http://localhost:3000",
  /** Search engines are kept out until SITE_LIVE is "true". */
  live: process.env.SITE_LIVE === "true",
  social: {
    instagram: "https://www.instagram.com/madebeauty_spa",
  },
} as const;
