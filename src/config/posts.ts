/**
 * DRAFT starter articles. A qualified professional must review the skin and
 * treatment advice before launch.
 */
export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  alt: string;
  sections: { heading: string; text: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "simple-daily-skincare-routine",
    title: "A simple daily skincare routine you can keep",
    category: "Skincare tips",
    excerpt:
      "You do not need a crowded shelf. Three or four steps, done most days, is a sound place to start.",
    image: "/images/blog/skincare.jpg",
    alt: "Woman in a towel wrap holding a jar of skincare",
    sections: [
      {
        heading: "Start with the basics",
        text: [
          "A routine you actually follow beats an elaborate one you give up on. In the morning, cleanse gently, moisturise and apply sunscreen. In the evening, cleanse away the day and moisturise again.",
        ],
      },
      {
        heading: "Add one thing at a time",
        text: [
          "If you want to try a serum or an exfoliant, introduce it on its own and give it a few weeks. That way, if your skin objects, you know what caused it.",
          "Test a new product on a small patch of skin first, and stop if you notice burning, swelling or a rash.",
        ],
      },
      {
        heading: "Know when to ask",
        text: [
          "Persistent breakouts, dark patches that are spreading or anything painful deserve a proper assessment. A skin analysis is a good first step, and some concerns need a doctor.",
        ],
      },
    ],
  },
  {
    slug: "your-first-facial",
    title: "What to expect at your first facial",
    category: "Facial care",
    excerpt:
      "A little preparation helps you relax and get more from the visit.",
    image: "/images/hero/facial.jpg",
    alt: "Guest receiving a facial",
    sections: [
      {
        heading: "Before you arrive",
        text: [
          "Come without heavy make-up if you can. Think about what bothers you most about your skin, and note any products, medication or allergies to mention.",
        ],
      },
      {
        heading: "During the treatment",
        text: [
          "Expect a short consultation, then cleansing and the steps chosen for your skin. Speak up if anything stings or feels too warm.",
        ],
      },
      {
        heading: "Afterwards",
        text: [
          "Your skin may look a little pink for a while. Use sunscreen, avoid picking and hold back on strong exfoliants until it has settled.",
        ],
      },
    ],
  },
  {
    slug: "gentle-care-for-acne-prone-skin",
    title: "Gentle care for acne-prone skin",
    category: "Skin health",
    excerpt:
      "Scrubbing harder rarely helps. A calmer approach is usually kinder to your skin.",
    image: "/images/about/face-mask.jpg",
    alt: "Therapist brushing a face mask onto a client",
    sections: [
      {
        heading: "Be gentle",
        text: [
          "Wash twice a day and after heavy sweating, using your fingertips and a mild cleanser. Harsh scrubbing can leave skin more irritated.",
        ],
      },
      {
        heading: "Leave spots alone",
        text: [
          "Squeezing can push inflammation deeper and may leave dark marks or scars, which often linger longer than the spot would have.",
        ],
      },
      {
        heading: "Get help early",
        text: [
          "Deep, painful or widespread acne should be seen by a dermatologist. Early care can lower the chance of scarring.",
        ],
      },
    ],
  },
  {
    slug: "sunscreen-for-darker-skin",
    title: "Why darker skin still needs sunscreen",
    category: "Skin health",
    excerpt:
      "Melanin offers some protection, but not enough to skip this step.",
    image: "/images/hero/spa-robe.jpg",
    alt: "Smiling woman in a white spa robe",
    sections: [
      {
        heading: "Protection still matters",
        text: [
          "Darker skin can still burn and be damaged by the sun. Sunlight can also deepen dark spots and patches, including marks left behind by breakouts.",
        ],
      },
      {
        heading: "What to look for",
        text: [
          "Choose a broad-spectrum sunscreen of at least SPF 30. Apply it every morning and again every couple of hours when you are outdoors.",
          "If some formulas leave a pale cast, try a gel or a tinted version.",
        ],
      },
    ],
  },
  {
    slug: "get-more-from-your-massage",
    title: "How to get more from your massage",
    category: "Wellness",
    excerpt: "Small choices before and after make the calm last longer.",
    image: "/images/hero/massage.jpg",
    alt: "Guest receiving a back massage",
    sections: [
      {
        heading: "Arrive unhurried",
        text: [
          "Give yourself a few spare minutes, skip the heavy meal and put your phone away. Tell your therapist about injuries, health conditions or pregnancy.",
        ],
      },
      {
        heading: "Say what you want",
        text: [
          "Pressure is personal. Ask for lighter or firmer at any point. A massage should not be something you have to endure.",
        ],
      },
      {
        heading: "Take it slowly after",
        text: [
          "Drink some water and, where you can, leave a little quiet time before going back to your day.",
        ],
      },
    ],
  },
];

/** Pictures that come with the site and can be used on articles. */
export const sitePictures = [
  "/images/blog/skincare.jpg",
  "/images/hero/facial.jpg",
  "/images/hero/massage.jpg",
  "/images/hero/hot-stone.jpg",
  "/images/hero/body-oils.jpg",
  "/images/hero/skincare.jpg",
  "/images/hero/spa-robe.jpg",
  "/images/about/face-mask.jpg",
  "/images/about/candle.jpg",
  "/images/about/towels.jpg",
  "/images/about/preparing.jpg",
  "/images/about/welcome.jpg",
];

/** What an article card needs. Keeps full article text out of the browser bundle. */
export type PostSummary = Omit<Post, "sections"> & { minutes: number };

export const readingMinutes = (post: Post) =>
  Math.max(
    1,
    Math.round(
      post.sections
        .flatMap((section) => section.text)
        .join(" ")
        .split(/\s+/).length / 200,
    ),
  );

export const summarise = ({ sections, ...post }: Post): PostSummary => ({
  ...post,
  minutes: readingMinutes({ ...post, sections }),
});
