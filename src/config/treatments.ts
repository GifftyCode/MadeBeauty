/**
 * PLACEHOLDER durations and prices (naira), and the treatment list itself:
 * confirm every entry with the client. Names and summaries must not promise
 * results.
 */
export type Treatment = {
  name: string;
  summary: string;
  minutes: number;
  price: number;
};

type Category = {
  /** Matches `serviceCategories` and the anchors in `treatmentLinks`. */
  id: string;
  /** Shown under the category when there is something a guest should know. */
  note?: string;
  treatments: Treatment[];
};

const t = (
  name: string,
  minutes: number,
  price: number,
  summary: string,
): Treatment => ({ name, minutes, price, summary });

export const treatmentCategories: Category[] = [
  {
    id: "spa-relaxation",
    treatments: [
      t("Relaxation massage", 60, 25000, "Gentle, flowing strokes to help you unwind."),
      t("Deep tissue massage", 60, 30000, "Firmer pressure for tight, hard-working muscles."),
      t("Hot stone therapy", 75, 35000, "Warm stones and oils to ease tension."),
      t("Aromatherapy massage", 60, 28000, "A calming massage with scented oils."),
      t("Body scrub", 45, 20000, "Exfoliation that leaves skin feeling smooth."),
      t("Hand & foot spa", 60, 15000, "A soak, scrub and massage for tired hands and feet."),
    ],
  },
  {
    id: "skin-facials",
    treatments: [
      t("Deep cleansing facial", 60, 20000, "Cleansing and extraction for congested skin."),
      t("Hydrating facial", 60, 22000, "Moisture for dry or dull-looking skin."),
      t("Acne treatment", 75, 30000, "Care planned around breakouts and oily skin."),
      t("Skin analysis test", 30, 10000, "A close look at your skin before choosing a plan."),
      t("Brightening body wash", 45, 18000, "A full-body cleanse for a fresher-looking glow."),
      t("Derma filler", 45, 120000, "Injectable volume, offered after a consultation."),
    ],
    note: "Injectable treatments are only for suitable adults, after a consultation with a qualified practitioner.",
  },
  {
    id: "body-contouring",
    treatments: [
      t("Fat reduction session", 60, 45000, "A non-surgical session focused on chosen areas."),
      t("Cellulite treatment", 60, 35000, "Care aimed at the look of dimpled skin."),
      t("Tummy sculpting", 60, 40000, "Non-surgical shaping and firming for the midsection."),
      t("Arm & waist contouring", 60, 38000, "Targeted non-surgical shaping."),
    ],
    note: "These are non-surgical treatments. Results differ, and they are not a substitute for weight-loss care.",
  },
  {
    id: "skin-correction",
    treatments: [
      t("Stretch mark treatment", 60, 35000, "Sessions to soften the look of stretch marks."),
      t("Sun burn care", 45, 18000, "Soothing care for sun-stressed skin."),
      t("Skin tag removal", 30, 15000, "Assessment first, then careful removal."),
      t("Bumps treatment", 45, 20000, "Care for razor bumps and ingrown hairs."),
      t("Knuckles treatment", 45, 18000, "Attention for darker knuckles and joints."),
      t("Permanent pink lips", 90, 60000, "Cosmetic lip colouring, after a consultation."),
    ],
  },
  {
    id: "dental-aesthetics",
    treatments: [
      t("Teeth whitening", 45, 40000, "Professional whitening for a brighter smile."),
      t("Teeth polishing", 30, 20000, "Polishing to lift surface stains."),
      t("Smile consultation", 30, 10000, "Talk through what you would like to change."),
    ],
    note: "Dental services are to be performed by appropriately qualified dental professionals.",
  },
  {
    id: "wellness",
    treatments: [
      t("IV drip", 60, 50000, "A hydration or wellness drip after a health check."),
      t("Wellness consultation", 30, 10000, "A conversation about your goals and routine."),
      t("Personalised wellness package", 90, 65000, "A mix of treatments planned around you."),
    ],
    note: "IV drips are given only after a health screening and are not suitable for everyone.",
  },
];

const popularNames = [
  "Relaxation massage",
  "Deep cleansing facial",
  "Acne treatment",
  "Skin analysis test",
  "Stretch mark treatment",
  "Teeth whitening",
  "Skin tag removal",
  "Brightening body wash",
];

const allTreatments = treatmentCategories.flatMap((c) => c.treatments);

/** Shown on the homepage; details come from the directory above. */
export const popularTreatments = popularNames.flatMap((name) =>
  allTreatments.filter((treatment) => treatment.name === name),
);

export const treatmentSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const treatmentHref = (name: string) =>
  `/services/${treatmentSlug(name)}`;

export function findTreatment(slug: string) {
  for (const category of treatmentCategories) {
    const treatment = category.treatments.find(
      (item) => treatmentSlug(item.name) === slug,
    );
    if (treatment) return { category, treatment };
  }
}

export const treatmentSlugs = () =>
  allTreatments.map((treatment) => treatmentSlug(treatment.name));

/** Opens the booking page with this treatment already chosen. */
export const bookTreatmentHref = (name: string) =>
  `/book?treatment=${treatmentSlug(name)}`;
