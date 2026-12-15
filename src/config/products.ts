/**
 * PLACEHOLDER products, sizes and prices (naira): replace with the client's
 * range. Descriptions must not make medical claims.
 */
export type Product = {
  /** Used in web addresses and the cart. Never changes once published. */
  slug: string;
  name: string;
  category: string;
  size: string;
  price: number;
  summary: string;
  image: string;
  alt: string;
  /** How many are in stock. The starter amount is a placeholder. */
  stock: number;
  featured: boolean;
};

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const STARTER_STOCK = 20;

const p = (
  name: string,
  category: string,
  size: string,
  price: number,
  summary: string,
  file: string,
  alt: string,
): Product => ({
  slug: slugify(name),
  name,
  category,
  size,
  price,
  summary,
  image: file.startsWith("/") ? file : `/images/products/${file}.jpg`,
  alt,
  stock: STARTER_STOCK,
  featured: false,
});

/** The first four are featured on the homepage. */
export const products: Product[] = [
  p("Gentle Cream Cleanser", "Cleansers", "150 ml", 8500, "A soft daily wash that leaves skin feeling comfortable.", "cleanser", "Plain white tube of cleanser on a peach block"),
  p("Brightening Body Wash", "Body care", "500 ml", 9500, "A creamy cleanse for a fresher-looking glow.", "body-wash", "Cream-coloured pump bottle of body wash"),
  p("Glow Face Serum", "Serums", "30 ml", 14000, "A light serum to layer under your moisturiser.", "serum", "Dark dropper bottle of face serum"),
  p("Whipped Body Butter", "Body care", "250 g", 11000, "Rich, fluffy moisture for dry areas.", "body-butter", "Cream-coloured jar of body butter"),
  p("Balancing Toner", "Toners", "100 ml", 7500, "A refreshing step between cleansing and serum.", "toner", "Glass pump bottle of toner beside a handwritten note"),
  p("Daily Moisture Cream", "Moisturisers", "50 g", 12500, "Everyday hydration with a soft finish.", "moisturiser", "Open jar of white face cream above a stone"),
  p("Night Repair Cream", "Moisturisers", "50 g", 13500, "A richer cream for your evening routine.", "night-cream", "Pink tube and jar arranged on blocks"),
  p("Clay Face Mask", "Masks", "75 g", 10500, "A weekly treat for oily-feeling areas.", "face-mask", "Stacked pink jars"),
  p("Smoothing Body Lotion", "Body care", "300 ml", 9000, "Light moisture that sinks in quickly.", "body-lotion", "Set of brown lotion bottles"),
  p("Nourishing Body Oil", "Body care", "100 ml", 10000, "A silky oil to seal in moisture after bathing.", "/images/hero/body-oils.jpg", "Amber bottles of body oil on woven fabric"),
];

/** Marks the first four as the homepage favourites. */
for (const product of products.slice(0, 4)) product.featured = true;

export { slugify as productSlug };

/** Pictures the admin can pick from. New uploads need file storage, added later. */
export const productImages = [...new Set(products.map((product) => product.image))];
