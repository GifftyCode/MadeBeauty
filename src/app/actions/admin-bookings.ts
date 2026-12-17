"use server";

import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { sendCancellation } from "@/lib/booking-emails";
import { db } from "@/lib/db";
import { sendReviewInvite } from "@/lib/review-emails";
import { text } from "@/lib/validation";

export async function adminCancelBooking(data: FormData) {
  await requireAdmin();
  const booking = await db.booking.findUnique({ where: { id: text(data, "id") } });
  if (!booking || booking.status !== "CONFIRMED") return;

  const cancelled = await db.booking.update({
    where: { id: booking.id },
    data: { status: "CANCELLED", cancelledAt: new Date(), cancelledBy: "admin" },
  });
  after(() => sendCancellation(cancelled, "admin"));
  revalidatePath("/admin/bookings");
}

export async function adminCompleteBooking(data: FormData) {
  await requireAdmin();
  // Only returns a row on the change to completed, so the guest is asked once.
  const completed = await db.booking.updateManyAndReturn({
    where: { id: text(data, "id"), status: "CONFIRMED", startsAt: { lt: new Date() } },
    data: { status: "COMPLETED" },
  });
  if (completed.length) after(() => sendReviewInvite(completed[0]));
  revalidatePath("/admin/bookings");
}
