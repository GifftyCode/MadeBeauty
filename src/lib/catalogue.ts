import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import {
  treatmentCategories,
  type Treatment,
} from "@/config/treatments";
import { db } from "./db";

export type CatalogueCategory = {
  id: string;
  note?: string;
  treatments: Treatment[];
};

export const CATALOGUE_TAG = "treatments";

/**
 * The treatments shown on the website. They come from the database so the
 * spa can manage them. If the database is empty or unreachable, the starter
 * list in the code is used, so the site never shows an empty menu.
 */
export async function getCatalogue(): Promise<CatalogueCategory[]> {
  "use cache";
  cacheTag(CATALOGUE_TAG);
  cacheLife("minutes");

  try {
    const rows = await db.treatment.findMany({
      where: { active: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    });
    if (rows.length) {
      return treatmentCategories.map((category) => ({
        id: category.id,
        note: category.note,
        treatments: rows
          .filter((row) => row.categoryId === category.id)
          .map((row) => ({
            slug: row.slug,
            name: row.name,
            popular: row.popular,
            summary: row.summary,
            image: row.image,
            alt: row.alt,
            minutes: row.minutes,
            price: row.price,
          })),
      }));
    }
  } catch (error) {
    console.error("Treatments could not be read from the database", error);
  }
  return treatmentCategories;
}

export async function getPopularTreatments() {
  const catalogue = await getCatalogue();
  return catalogue.flatMap((category) =>
    category.treatments.filter((treatment) => treatment.popular),
  );
}

export async function getTreatmentSlugs() {
  const catalogue = await getCatalogue();
  return catalogue.flatMap((category) =>
    category.treatments.map((treatment) => treatment.slug),
  );
}

export async function findTreatment(slug: string) {
  const catalogue = await getCatalogue();
  for (const category of catalogue) {
    const treatment = category.treatments.find((item) => item.slug === slug);
    if (treatment) return { category, treatment };
  }
}

/**
 * Fills an empty treatments table with the starter list, so booking works
 * from the first visit. Does nothing once any treatment exists.
 */
export async function seedStarterTreatments() {
  if ((await db.treatment.count()) > 0) return 0;
  const all = treatmentCategories.flatMap((category) =>
    category.treatments.map((treatment) => ({
      ...treatment,
      categoryId: category.id,
    })),
  );
  await db.treatment.createMany({
    data: all.map((treatment, index) => ({ ...treatment, sortOrder: index + 1 })),
    skipDuplicates: true,
  });
  return all.length;
}

/** A bookable treatment, seeding the starter list first if none exist yet. */
export async function findBookableTreatment(slug: string) {
  const find = () => db.treatment.findFirst({ where: { slug, active: true } });
  return (await find()) ?? ((await seedStarterTreatments()) ? find() : null);
}
