import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";

export const REVIEWS_TAG = "reviews";

export type PublicReview = {
  id: string;
  rating: number;
  text: string;
  name: string;
  treatment: string | null;
};

/** Reviews that may be shown to the public, most recently approved first. */
export async function getPublicReviews(): Promise<PublicReview[]> {
  "use cache";
  cacheTag(REVIEWS_TAG);
  cacheLife("minutes");

  try {
    const rows = await db.review.findMany({
      where: { status: "APPROVED", canPublish: true },
      orderBy: { approvedAt: "desc" },
      take: 6,
      include: { booking: { select: { treatmentName: true } } },
    });
    return rows.map((row) => ({
      id: row.id,
      rating: row.rating,
      text: row.text,
      name: row.displayName,
      treatment: row.showTreatment ? row.booking.treatmentName : null,
    }));
  } catch (error) {
    console.error("Reviews could not be read from the database", error);
    return [];
  }
}
