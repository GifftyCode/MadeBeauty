import "server-only";
import { siteConfig } from "@/config/site";

type EventInput = {
  reference: string;
  title: string;
  startsAt: Date;
  endsAt: Date;
  description: string;
  cancelled?: boolean;
};

const stamp = (date: Date) =>
  date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

const escape = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Lines must not pass 75 bytes; continuation lines begin with a space. */
function fold(line: string) {
  const parts: string[] = [];
  let current = "";
  for (const char of line) {
    if (Buffer.byteLength(current + char) > 73) {
      parts.push(current);
      current = char;
    } else current += char;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

/** A calendar file that opens in Apple, Google and Outlook calendars. */
export function buildIcs(event: EventInput) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MadeBeauty Spa//Bookings//EN",
    "CALSCALE:GREGORIAN",
    `METHOD:${event.cancelled ? "CANCEL" : "PUBLISH"}`,
    "BEGIN:VEVENT",
    `UID:${event.reference}@madebeauty`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(event.startsAt)}`,
    `DTEND:${stamp(event.endsAt)}`,
    `SEQUENCE:${event.cancelled ? 1 : 0}`,
    `STATUS:${event.cancelled ? "CANCELLED" : "CONFIRMED"}`,
    `SUMMARY:${escape(event.title)}`,
    `LOCATION:${escape(`${siteConfig.name}, ${siteConfig.address}`)}`,
    `DESCRIPTION:${escape(event.description)}`,
    ...(event.cancelled
      ? []
      : [
          "BEGIN:VALARM",
          "ACTION:DISPLAY",
          "DESCRIPTION:Your appointment is tomorrow",
          "TRIGGER:-P1D",
          "END:VALARM",
        ]),
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function googleCalendarUrl(event: EventInput) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${stamp(event.startsAt)}/${stamp(event.endsAt)}`,
    details: event.description,
    location: `${siteConfig.name}, ${siteConfig.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
