"use server";

import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { sendCancellation } from "@/lib/booking-emails";
import { db } from "@/lib/db";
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
  await db.booking.updateMany({
    where: { id: text(data, "id"), status: "CONFIRMED", startsAt: { lt: new Date() } },
    data: { status: "COMPLETED" },
  });
  revalidatePath("/admin/bookings");
}
