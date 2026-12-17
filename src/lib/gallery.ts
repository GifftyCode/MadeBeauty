import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";

export const GALLERY_TAG = "gallery";

export const galleryPhoto = (id: string, side: "before" | "after") =>
  `/gallery/${id}/${side}`;

/** Published before-and-after pairs, newest first. Photos are loaded separately. */
export async function getPublishedGallery() {
  "use cache";
  cacheTag(GALLERY_TAG);
  cacheLife("minutes");

  try {
    return await db.galleryItem.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 6,
      select: { id: true, treatment: true },
    });
  } catch (error) {
    console.error("The gallery could not be read from the database", error);
    return [];
  }
}
