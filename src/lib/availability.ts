import "server-only";
import { bookingRules } from "@/config/booking";
import { db } from "./db";
import {
  addDays,
  clock,
  DATE_PATTERN,
  lagosDate,
  minutesOf,
  toInstant,
  weekday,
} from "./time";

const HOUR = 60 * 60 * 1000;
const MINUTE = 60 * 1000;

/** Whether guests can book anything at all on this date. */
export function isBookableDate(date: string, now = new Date()) {
  if (!DATE_PATTERN.test(date) || Number.isNaN(toInstant(date, "12:00").getTime())) {
    return false;
  }
  if (!(bookingRules.openDays as readonly number[]).includes(weekday(date))) {
    return false;
  }
  const today = lagosDate(now);
  return date >= today && date <= addDays(today, bookingRules.maxAdvanceDays);
}

/** Every start time in the day where a treatment of this length ends by closing. */
export function candidateTimes(minutes: number) {
  const times: string[] = [];
  const close = minutesOf(bookingRules.closes);
  for (
    let start = minutesOf(bookingRules.opens);
    start + minutes <= close;
    start += bookingRules.slotMinutes
  ) {
    times.push(clock(start));
  }
  return times;
}

export const blockedUntil = (startsAt: Date, minutes: number) =>
  new Date(startsAt.getTime() + (minutes + bookingRules.cleaningMinutes) * MINUTE);

/** Booked rooms that clash with the proposed time, per room number. */
async function dayBookings(date: string) {
  return db.booking.findMany({
    where: {
      status: { not: "CANCELLED" },
      startsAt: { lt: toInstant(addDays(date, 1), "00:00") },
      blockedUntil: { gt: toInstant(date, "00:00") },
    },
    select: { room: true, startsAt: true, blockedUntil: true },
  });
}

type Held = Awaited<ReturnType<typeof dayBookings>>;

function freeRooms(held: Held, start: Date, until: Date) {
  const busy = new Set(
    held
      .filter((b) => b.startsAt < until && b.blockedUntil > start)
      .map((b) => b.room),
  );
  return Array.from({ length: bookingRules.rooms }, (_, i) => i + 1).filter(
    (room) => !busy.has(room),
  );
}

/** Start times that still have a free room, for one treatment on one date. */
export async function availableTimes(
  minutes: number,
  date: string,
  now = new Date(),
) {
  if (!isBookableDate(date, now)) return [];
  const earliest = now.getTime() + bookingRules.minNoticeHours * HOUR;
  const held = await dayBookings(date);

  return candidateTimes(minutes).filter((time) => {
    const start = toInstant(date, time);
    return (
      start.getTime() >= earliest &&
      freeRooms(held, start, blockedUntil(start, minutes)).length > 0
    );
  });
}

/** Rooms free for this exact time, best first. */
export async function roomsFreeAt(minutes: number, date: string, time: string) {
  const start = toInstant(date, time);
  return freeRooms(await dayBookings(date), start, blockedUntil(start, minutes));
}
