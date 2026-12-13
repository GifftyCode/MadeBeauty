/**
 * SAMPLES ONLY. Never publish these as real. Replace each review with one a
 * client actually gave, and add photos only with that client's written consent.
 */
export const sampleReviews = [
  {
    treatment: "Deep cleansing facial",
    quote:
      "They took time to look at my skin before doing anything, and explained what I could do at home.",
  },
  {
    treatment: "Relaxation massage",
    quote:
      "Calm room, clean linen and no rushing. I slept better that night than I had all week.",
  },
  {
    treatment: "Teeth whitening",
    quote:
      "Every step was explained, it was comfortable, and they were honest about what to expect.",
  },
];

type Result = { treatment: string; before?: string; after?: string };

/** Add `before` and `after` image paths once consented photos arrive. */
export const results: Result[] = [
  { treatment: "Acne care" },
  { treatment: "Stretch mark treatment" },
  { treatment: "Teeth whitening" },
];
