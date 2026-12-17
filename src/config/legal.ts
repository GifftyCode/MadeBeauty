/**
 * DRAFTS, not legal advice. A lawyer should review these before launch, and
 * they must be updated whenever accounts, payments, analytics or a mailing
 * service are added.
 */
import { siteConfig } from "./site";

export type LegalDocument = {
  lead: string;
  accent: string;
  intro: string;
  sections: { heading: string; text: string[] }[];
};

const contact = `Email ${siteConfig.email} or call ${siteConfig.phones[0].label}.`;

export const privacyPolicy: LegalDocument = {
  lead: "Privacy",
  accent: "Policy",
  intro: `How ${siteConfig.legalName} handles personal information.`,
  sections: [
    {
      heading: "What this website collects",
      text: [
        "You can browse this website without creating an account. The contact form passes your message to your own WhatsApp or email app.",
        "If you join our newsletter, we store your email address and the date you joined, to send you skin tips, news and offers. Every newsletter has an unsubscribe link, and unsubscribing deletes your address from the list.",
        "When you book an appointment, we store your name, email address, phone number, the treatment and time you chose, and any note you add. We use them to run your appointment and email you a confirmation and calendar invitation. We also email these details to our team.",
        "When you order from the shop, we store your name, contact details, delivery address if you choose delivery, and what you ordered, to prepare and deliver it and keep our records.",
        "After a visit we may email you to ask for a review. If you leave one, we store your rating, your words and the name you give. We show it on this website only if you allow it, and name your treatment only if you allow that too. You can ask us to remove it at any time.",
        "If you create an account, we store your name, email address, phone number, your choice about offers, and when you accepted our terms. Your password is stored only in a scrambled form that we cannot read.",
        "Our hosting provider may keep basic technical records, such as IP address and browser type, to keep the site secure and working.",
      ],
    },
    {
      heading: "What you share with us",
      text: [
        "When you message, call, email or visit us, we receive what you choose to tell us, such as your name, contact details and the treatment you are interested in. Treatments may require health information, which we ask for only to look after you safely.",
        "We use this to reply to you, arrange and deliver treatments and orders, and meet our legal duties. We do not sell your information.",
      ],
    },
    {
      heading: "Photographs",
      text: [
        "We will not publish photographs of you, including before-and-after pictures, without your written consent. You can withdraw that consent at any time.",
      ],
    },
    {
      heading: "Other services",
      text: [
        "Links to WhatsApp, Instagram and Google Maps take you to services with their own privacy policies.",
      ],
    },
    {
      heading: "Your rights",
      text: [
        `Under the Nigeria Data Protection Act 2023 you may ask to see, correct or delete your personal information, or object to how it is used. If you have an account you can download your data and delete your account yourself from your account page. Past appointments and orders are kept for our accounts, with your name and contact details removed. For anything else, ${contact} You may also complain to the Nigeria Data Protection Commission.`,
      ],
    },
  ],
};

export const terms: LegalDocument = {
  lead: "Terms &",
  accent: "Conditions",
  intro: `The terms for using the ${siteConfig.name} website.`,
  sections: [
    {
      heading: "Information on this site",
      text: [
        "Descriptions of treatments, products and skincare are general information and not medical advice. Whether a treatment suits you is decided at consultation, and results differ from person to person.",
      ],
    },
    {
      heading: "Prices and availability",
      text: [
        "Prices shown are a guide and may change. We confirm the price before any treatment begins or any order is accepted.",
      ],
    },
    {
      heading: "Bookings and orders",
      text: [
        "An appointment booked on this website is confirmed when you receive our confirmation email. An order is received when you place it, and we may cancel it and contact you if an item turns out to be unavailable. Orders are paid for on collection or delivery unless we say otherwise.",
        "If you need to change or cancel an appointment, please tell us as early as you can.",
      ],
    },
    {
      heading: "Content",
      text: [
        `The text and branding on this website belong to ${siteConfig.legalName} or are used with permission. Please do not copy them without asking.`,
      ],
    },
    {
      heading: "Contact",
      text: [`These terms are governed by the laws of Nigeria. ${contact}`],
    },
  ],
};

export const cookiePolicy: LegalDocument = {
  lead: "Cookie",
  accent: "Policy",
  intro: "What this website stores on your device.",
  sections: [
    {
      heading: "Cookies we use",
      text: [
        "When you sign in, we set one cookie that keeps you signed in for up to seven days. It is needed for your account to work and is removed when you sign out.",
        "This website does not currently set advertising or analytics cookies.",
        "If we add features that need other cookies, such as visitor statistics, we will update this page and ask for your consent where it is required.",
      ],
    },
    {
      heading: "Your shopping cart",
      text: [
        "When you add a product to your cart, your browser remembers the products and quantities so they are still there when you come back. This uses your browser's local storage and not a cookie. It contains no name or contact details, and it is emptied when you place your order. You can also clear it by removing the items or clearing this site's data in your browser.",
      ],
    },
    {
      heading: "Other websites",
      text: [
        "Sites you open from our links, such as WhatsApp, Instagram or Google Maps, may set their own cookies under their own policies.",
      ],
    },
    { heading: "Questions", text: [contact] },
  ],
};
