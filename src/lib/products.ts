import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { products as starterProducts, type Product } from "@/config/products";
import { db } from "./db";

export const PRODUCTS_TAG = "products";

/**
 * The products shown in the shop. They come from the database so the spa can
 * manage them, with the starter list as a fallback when the table is empty or
 * unreachable.
 */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(PRODUCTS_TAG);
  cacheLife("minutes");

  try {
    const rows = await db.product.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    });
    if (rows.length) return rows;
  } catch (error) {
    console.error("Products could not be read from the database", error);
  }
  return starterProducts;
}

export async function getFeaturedProducts() {
  return (await getProducts()).filter((product) => product.featured).slice(0, 4);
}

/** Fills an empty products table with the starter list so ordering works. */
export async function seedStarterProducts() {
  if ((await db.product.count()) > 0) return 0;
  await db.product.createMany({
    data: starterProducts.map((product, index) => ({ ...product, sortOrder: index + 1 })),
    skipDuplicates: true,
  });
  return starterProducts.length;
}
