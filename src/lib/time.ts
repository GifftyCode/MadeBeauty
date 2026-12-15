import { bookingRules } from "@/config/booking";

/** Dates are plain "YYYY-MM-DD" strings in Lagos time; times are "HH:MM". */

export const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** The moment a Lagos date and clock time happens. */
export function toInstant(date: string, time: string) {
  return new Date(`${date}T${time}:00${bookingRules.utcOffset}`);
}

/** Today's date in Lagos. */
export function lagosDate(instant: Date) {
  return new Date(instant.getTime() + 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function addDays(date: string, days: number) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** 0 is Sunday. */
export function weekday(date: string) {
  return new Date(`${date}T12:00:00Z`).getUTCDay();
}

export function minutesOf(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function clock(minutes: number) {
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

const zone = { timeZone: bookingRules.timeZone };

export const formatTime = (instant: Date) =>
  new Intl.DateTimeFormat("en-NG", {
    ...zone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })
    .format(instant)
    .replace(/\s?([ap])m/i, (_, x: string) => ` ${x.toUpperCase()}M`);

export const formatDay = (instant: Date) =>
  new Intl.DateTimeFormat("en-NG", {
    ...zone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(instant);

/** "10:30" as "10:30 AM". */
export const formatClock = (time: string) => formatTime(toInstant("2030-01-01", time));
