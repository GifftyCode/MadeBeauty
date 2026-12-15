import "server-only";
import type { Booking } from "@/generated/prisma/client";
import { siteConfig } from "@/config/site";
import { bookingRules } from "@/config/booking";
import { buildIcs } from "./ics";
import { adminEmail, sendMail } from "./mail";
import { formatDay, formatTime } from "./time";
import { formatNaira } from "./money";

export const esc = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const manageUrl = (booking: Pick<Booking, "token">) =>
  `${siteConfig.url}/booking/${booking.token}`;

export function calendarEvent(booking: Booking) {
  return {
    reference: booking.reference,
    title: `${booking.treatmentName} at ${siteConfig.name}`,
    startsAt: booking.startsAt,
    endsAt: booking.endsAt,
    description: `Booking ${booking.reference}. Manage or cancel: ${manageUrl(booking)}`,
  };
}

const when = (b: Booking) =>
  `${formatDay(b.startsAt)}, ${formatTime(b.startsAt)} to ${formatTime(b.endsAt)}`;

/** One brand-coloured email shell, with a heading, rows of details and a button. */
export function layout(opts: {
  heading: string;
  intro: string;
  rows: [string, string][];
  button?: { label: string; href: string };
  footer?: string;
}) {
  const rows = opts.rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 16px 8px 0;color:#6b5c54;vertical-align:top">${esc(k)}</td><td style="padding:8px 0;color:#22110a">${esc(v)}</td></tr>`,
    )
    .join("");
  const button = opts.button
    ? `<p style="margin:28px 0"><a href="${esc(opts.button.href)}" style="background:#8f5f45;color:#fdfbf9;padding:14px 26px;text-decoration:none;letter-spacing:2px;font-size:12px;text-transform:uppercase">${esc(opts.button.label)}</a></p>`
    : "";
  return `<div style="background:#f8f3ef;padding:24px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6">
<div style="max-width:560px;margin:auto;background:#ffffff;padding:32px">
<p style="margin:0;letter-spacing:4px;font-size:13px;color:#8f5f45">MADEBEAUTY SPA</p>
<h1 style="font-family:Georgia,serif;font-weight:normal;color:#22110a;font-size:28px;margin:12px 0">${esc(opts.heading)}</h1>
<p style="color:#4a2f22">${esc(opts.intro)}</p>
<table style="border-collapse:collapse;margin-top:12px">${rows}</table>${button}
<p style="color:#6b5c54;font-size:13px">${esc(opts.footer ?? "")}</p>
</div></div>`;
}

const details = (b: Booking): [string, string][] => [
  ["Treatment", b.treatmentName],
  ["When", when(b)],
  ["Where", `${siteConfig.name}, ${siteConfig.address}`],
  ["Price", `${formatNaira(b.price)} (confirmed at your visit)`],
  ["Reference", b.reference],
];

const text = (lines: string[]) => lines.join("\n");

export async function sendBookingConfirmation(b: Booking) {
  const event = calendarEvent(b);
  const policy = `You can cancel online until ${bookingRules.cancelUntilHoursBefore} hours before your appointment. After that, please call ${siteConfig.phones[0].label}.`;
  await sendMail({
    to: b.email,
    subject: `Your appointment is confirmed: ${b.treatmentName}, ${formatDay(b.startsAt)}`,
    html: layout({
      heading: `You're booked, ${b.name.split(" ")[0]}`,
      intro: "Your appointment is confirmed. A calendar invitation is attached.",
      rows: details(b),
      button: { label: "View or cancel booking", href: manageUrl(b) },
      footer: `${policy} Please arrive a few minutes early.`,
    }),
    text: text([
      `You're booked, ${b.name.split(" ")[0]}.`,
      "",
      ...details(b).map(([k, v]) => `${k}: ${v}`),
      "",
      `View or cancel: ${manageUrl(b)}`,
      policy,
    ]),
    icalEvent: { method: "PUBLISH", filename: "appointment.ics", content: buildIcs(event) },
  });
}

export async function sendAdminNewBooking(b: Booking) {
  const rows: [string, string][] = [
    ...details(b),
    ["Room", String(b.room)],
    ["Guest", b.name],
    ["Phone", b.phone],
    ["Email", b.email],
    ["Notes", b.notes || "None"],
  ];
  await sendMail({
    to: adminEmail,
    subject: `New booking: ${b.treatmentName}, ${formatDay(b.startsAt)} ${formatTime(b.startsAt)}`,
    html: layout({
      heading: "New booking",
      intro: `${b.name} has booked online.`,
      rows,
      button: { label: "Open bookings", href: `${siteConfig.url}/admin/bookings` },
    }),
    text: text(["New booking", "", ...rows.map(([k, v]) => `${k}: ${v}`)]),
    icalEvent: { method: "PUBLISH", filename: "appointment.ics", content: buildIcs(calendarEvent(b)) },
  });
}

export async function sendCancellation(b: Booking, by: "customer" | "admin") {
  const who = by === "customer" ? "You cancelled" : "We have cancelled";
  const rows = details(b).slice(0, 2) as [string, string][];
  await sendMail({
    to: b.email,
    subject: `Appointment cancelled: ${b.treatmentName}, ${formatDay(b.startsAt)}`,
    html: layout({
      heading: "Appointment cancelled",
      intro: `${who} this appointment. It has been removed from your calendar if you added it.`,
      rows,
      button: { label: "Book another time", href: `${siteConfig.url}/book` },
      footer: `Questions? Call ${siteConfig.phones[0].label}.`,
    }),
    text: text([`${who} this appointment.`, "", ...rows.map(([k, v]) => `${k}: ${v}`), "", `Book again: ${siteConfig.url}/book`]),
    icalEvent: { method: "CANCEL", filename: "appointment.ics", content: buildIcs({ ...calendarEvent(b), cancelled: true }) },
  });
  await sendMail({
    to: adminEmail,
    subject: `Booking cancelled: ${b.treatmentName}, ${formatDay(b.startsAt)} ${formatTime(b.startsAt)}`,
    text: text([
      `${b.name} (${b.phone}, ${b.email}) cancelled by ${by}.`,
      ...details(b).map(([k, v]) => `${k}: ${v}`),
      `Room ${b.room} is free again.`,
    ]),
  });
}
