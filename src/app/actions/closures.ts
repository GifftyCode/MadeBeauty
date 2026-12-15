"use server";

import { revalidatePath } from "next/cache";
import { bookingRules } from "@/config/booking";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { addDays, DATE_PATTERN, toInstant } from "@/lib/time";
import { text, type FormState } from "@/lib/validation";

export async function createClosure(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  await requireAdmin();
  const start = text(data, "start");
  const end = text(data, "end") || start;
  const allDay = data.get("allDay") === "on";
  const from = text(data, "from") || bookingRules.opens;
  const to = text(data, "to") || bookingRules.closes;
  const scope = text(data, "room");
  const room = scope === "all" ? null : Number(scope);
  const reason = text(data, "reason").slice(0, 120) || null;

  if (!DATE_PATTERN.test(start) || !DATE_PATTERN.test(end) || end < start) {
    return { message: "Choose a start date, and an end date that is not earlier." };
  }
  if (room !== null && !(room >= 1 && room <= bookingRules.rooms)) {
    return { message: "Choose what is closed." };
  }
  if (!allDay && from >= to) {
    return { message: "The closing time must be after the opening time." };
  }

  // Part of a day applies to a single date; all-day can cover a range.
  const startsAt = toInstant(start, allDay ? "00:00" : from);
  const endsAt = allDay ? toInstant(addDays(end, 1), "00:00") : toInstant(start, to);

  const clashing = await db.booking.count({
    where: {
      status: "CONFIRMED",
      startsAt: { lt: endsAt },
      endsAt: { gt: startsAt },
      ...(room === null ? {} : { room }),
    },
  });

  await db.closure.create({ data: { startsAt, endsAt, room, reason } });
  revalidatePath("/admin/closures");
  return {
    success: true,
    message: clashing
      ? clashing === 1
        ? "Added. 1 existing booking falls in this period. Please review it under Bookings."
        : `Added. ${clashing} existing bookings fall in this period. Please review them under Bookings.`
      : "Added.",
  };
}

export async function deleteClosure(data: FormData) {
  await requireAdmin();
  await db.closure.deleteMany({ where: { id: text(data, "id") } });
  revalidatePath("/admin/closures");
}
