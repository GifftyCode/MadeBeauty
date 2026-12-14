/** PLACEHOLDER figures: replace with the client's real numbers before launch. */
export const stats = [
  { value: 6, suffix: "+", label: "Years of care" },
  { value: 1500, suffix: "+", label: "Guests welcomed" },
  { value: 30, suffix: "+", label: "Treatments offered" },
];

export const reasons = [
  {
    icon: "consult",
    title: "We look before we treat",
    text: "Every new skin or body concern starts with a consultation, so the plan suits you.",
  },
  {
    icon: "hands",
    title: "Trained, gentle hands",
    text: "Your therapist explains each step, checks in with you and never rushes the work.",
  },
  {
    icon: "hygiene",
    title: "Hygiene comes first",
    text: "Fresh linen, sanitised tools and a clean room are prepared for every single guest.",
  },
  {
    icon: "honest",
    title: "Honest advice",
    text: "We tell you what a treatment can realistically do, and when something else suits you better.",
  },
] as const;

/** PLACEHOLDER wording for the About page: the client should approve all of it. */
export const direction = [
  {
    title: "Our mission",
    text: "To help every guest feel comfortable in their skin, through careful treatment, honest advice and unhurried service.",
  },
  {
    title: "Our vision",
    text: "To be the spa and skin clinic people trust first, and happily recommend to the ones they love.",
  },
];

export const careValues = [
  {
    title: "We listen first",
    text: "Your concerns, comfort and budget shape what we suggest.",
  },
  {
    title: "We explain clearly",
    text: "You know what will happen, how it may feel and what it costs before we begin.",
  },
  {
    title: "We respect your privacy",
    text: "Your details and photos are never shared without your permission.",
  },
  {
    title: "We follow through",
    text: "You leave with simple aftercare advice, and we are a message away if you have questions.",
  },
];

export const safetyStandards = [
  "Fresh linen and towels for every guest",
  "Tools cleaned and sanitised between treatments",
  "Single-use items opened in front of you",
  "Treatment beds and surfaces wiped down after each visit",
  "A health and allergy check before any new treatment",
];

/** Names, photos and biographies to come from the client. */
export const teamRoles = [
  {
    role: "Lead Aesthetician",
    text: "Plans skin care programmes and oversees facial treatments.",
  },
  {
    role: "Massage Therapist",
    text: "Looks after relaxation massage and body treatments.",
  },
  {
    role: "Skin Specialist",
    text: "Carries out skin analysis and correction treatments.",
  },
];

/** Publish only credentials the client can show documents for. */
export const credentials = [
  { title: "Qualifications", text: "Our team's training will be listed here." },
  {
    title: "Certifications",
    text: "Product and treatment certificates will be listed here.",
  },
  {
    title: "Accreditations & awards",
    text: "Memberships and recognitions will be listed here.",
  },
];

export const spaces = [
  {
    image: "/images/about/towels.jpg",
    alt: "Rolled white towels stacked on a wooden stool",
    caption: "Fresh for every guest",
  },
  {
    image: "/images/about/candle.jpg",
    alt: "Lit candle beside folded towels",
    caption: "A calm atmosphere",
  },
  {
    image: "/images/about/preparing.jpg",
    alt: "Hands smoothing clean linen over a treatment bed",
    caption: "Prepared before you arrive",
  },
];
