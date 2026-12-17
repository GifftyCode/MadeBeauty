"use server";

import { revalidatePath, updateTag } from "next/cache";
import { after } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { sendAdminNewReview } from "@/lib/review-emails";
import { REVIEWS_TAG } from "@/lib/reviews";
import { text, type FormState } from "@/lib/validation";

export async function submitReview(_state: FormState, data: FormData): Promise<FormState> {
  const token = text(data, "token");
  const booking = token
    ? await db.booking.findUnique({ where: { token }, select: { id: true, status: true } })
    : null;
  if (!booking || booking.status !== "COMPLETED") {
    return { message: "A review can be left once your visit is complete." };
  }

  const rating = Number(text(data, "rating"));
  const words = text(data, "text");
  const displayName = text(data, "displayName");
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { message: "Please choose from 1 to 5 stars." };
  if (words.length < 10 || words.length > 600) return { message: "Please write between 10 and 600 characters." };
  if (displayName.length < 2 || displayName.length > 40) return { message: "Please enter the name to show, for example Amaka O." };

  const canPublish = data.get("canPublish") === "on";
  let review;
  try {
    review = await db.review.create({
      data: {
        bookingId: booking.id,
        rating,
        text: words,
        displayName,
        canPublish,
        showTreatment: canPublish && data.get("showTreatment") === "on",
      },
    });
  } catch (error) {
    if ((error as { code?: string }).code === "P2002") return { message: "You have already left a review for this visit." };
    console.error(error);
    return { message: "That could not be sent. Please try again." };
  }

  after(() => sendAdminNewReview(review));
  revalidatePath(`/booking/${token}`);
  return { success: true };
}

/** A change to what is public must show on the very next visit to the homepage. */
function refresh() {
  updateTag(REVIEWS_TAG);
  revalidatePath("/");
  revalidatePath("/admin/reviews");
}

export async function approveReview(data: FormData) {
  await requireAdmin();
  await db.review.updateMany({
    where: { id: text(data, "id"), canPublish: true },
    data: { status: "APPROVED", approvedAt: new Date() },
  });
  refresh();
}

export async function hideReview(data: FormData) {
  await requireAdmin();
  await db.review.updateMany({
    where: { id: text(data, "id") },
    data: { status: "HIDDEN", approvedAt: null },
  });
  refresh();
}
