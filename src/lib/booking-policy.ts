import { bookingRules } from "@/config/booking";

/** Whether a guest can still cancel online. Admins can always cancel. */
export function canCancelOnline(
  booking: { status: string; startsAt: Date },
  now = new Date(),
) {
  const cutoff = booking.startsAt.getTime() - bookingRules.cancelUntilHoursBefore * 3_600_000;
  return booking.status === "CONFIRMED" && now.getTime() < cutoff;
}
