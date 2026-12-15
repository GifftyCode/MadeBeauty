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

/** Bookings and closures that touch this date. */
async function dayLoad(date: string) {
  const from = toInstant(date, "00:00");
  const to = toInstant(addDays(date, 1), "00:00");
  const [held, closures] = await Promise.all([
    db.booking.findMany({
      where: { status: { not: "CANCELLED" }, startsAt: { lt: to }, blockedUntil: { gt: from } },
      select: { room: true, startsAt: true, blockedUntil: true },
    }),
    db.closure.findMany({
      where: { startsAt: { lt: to }, endsAt: { gt: from } },
      select: { room: true, startsAt: true, endsAt: true },
    }),
  ]);
  return { held, closures };
}

type Load = Awaited<ReturnType<typeof dayLoad>>;

/** Rooms free for a treatment that runs from start to end (cleaning until `until`). */
function freeRooms(load: Load, start: Date, end: Date, until: Date) {
  const shut = load.closures.filter((c) => c.startsAt < end && c.endsAt > start);
  if (shut.some((c) => c.room === null)) return [];

  const busy = new Set([
    ...load.held.filter((b) => b.startsAt < until && b.blockedUntil > start).map((b) => b.room),
    ...shut.map((c) => c.room),
  ]);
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
  const load = await dayLoad(date);

  return candidateTimes(minutes).filter((time) => {
    const start = toInstant(date, time);
    const end = new Date(start.getTime() + minutes * MINUTE);
    return (
      start.getTime() >= earliest &&
      freeRooms(load, start, end, blockedUntil(start, minutes)).length > 0
    );
  });
}

/** Rooms free for this exact time, best first. */
export async function roomsFreeAt(minutes: number, date: string, time: string) {
  const start = toInstant(date, time);
  const end = new Date(start.getTime() + minutes * MINUTE);
  return freeRooms(await dayLoad(date), start, end, blockedUntil(start, minutes));
}

/** Dates in the booking window when the whole spa is shut for opening hours. */
export async function closedDates(from: string, to: string) {
  const closures = await db.closure.findMany({
    where: { room: null, endsAt: { gt: toInstant(from, "00:00") }, startsAt: { lt: toInstant(addDays(to, 1), "00:00") } },
    select: { startsAt: true, endsAt: true },
  });
  const dates: string[] = [];
  for (let date = from; date <= to; date = addDays(date, 1)) {
    const opens = toInstant(date, bookingRules.opens);
    const closes = toInstant(date, bookingRules.closes);
    if (closures.some((c) => c.startsAt <= opens && c.endsAt >= closes)) dates.push(date);
  }
  return dates;
}
