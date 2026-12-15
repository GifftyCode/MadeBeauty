"use server";

import { randomBytes } from "node:crypto";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { bookingRules } from "@/config/booking";
import {
  availableTimes,
  blockedUntil,
  candidateTimes,
  isBookableDate,
  roomsFreeAt,
} from "@/lib/availability";
import {
  sendAdminNewBooking,
  sendBookingConfirmation,
  sendCancellation,
} from "@/lib/booking-emails";
import { canCancelOnline } from "@/lib/booking-policy";
import { findBookableTreatment } from "@/lib/catalogue";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/session";
import { formatClock, toInstant } from "@/lib/time";
import {
  checkEmail,
  checkName,
  checkPhone,
  collectErrors,
  text,
  type FormState,
} from "@/lib/validation";

export type Slot = { value: string; label: string };

/** Times that are still free for a treatment on a date. */
export async function getAvailableSlots(
  treatmentSlug: string,
  date: string,
): Promise<Slot[]> {
  const treatment = await findBookableTreatment(treatmentSlug);
  if (!treatment) return [];
  const times = await availableTimes(treatment.minutes, date);
  return times.map((value) => ({ value, label: formatClock(value) }));
}

const REFERENCE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const reference = () =>
  "MB-" +
  Array.from(randomBytes(6), (b) => REFERENCE_CHARS[b % REFERENCE_CHARS.length]).join("");

/** True when the database refused because the room was already taken. */
const isRoomClash = (error: unknown) => {
  const e = error as { code?: string; message?: string; meta?: unknown; cause?: unknown };
  return /booking_no_room_overlap|23P01/.test(
    `${e.code} ${e.message} ${JSON.stringify(e.meta ?? "")} ${String(e.cause ?? "")}`,
  );
};

export async function createBooking(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  // A hidden field that only automated form fillers complete.
  if (text(data, "website")) return { message: "Something went wrong." };

  const slug = text(data, "treatment");
  const date = text(data, "date");
  const time = text(data, "time");
  const name = text(data, "name");
  const email = text(data, "email").toLowerCase();
  const phone = text(data, "phone");
  const notes = text(data, "notes").slice(0, 500);
  const values = { treatment: slug, date, time, name, email, phone, notes };

  const errors = collectErrors({
    name: checkName(name),
    email: checkEmail(email),
    phone: checkPhone(phone),
  });
  if (errors) return { errors, values };

  const treatment = await findBookableTreatment(slug);
  if (!treatment) return { message: "Please choose a treatment.", values };
  if (!isBookableDate(date) || !candidateTimes(treatment.minutes).includes(time)) {
    return { message: "Please choose an available day and time.", values };
  }

  const startsAt = toInstant(date, time);
  if (startsAt.getTime() < Date.now() + bookingRules.minNoticeHours * 3_600_000) {
    return { message: "That time is too soon to book online. Please call us.", values };
  }

  const active = await db.booking.count({
    where: { email, status: "CONFIRMED", startsAt: { gt: new Date() } },
  });
  if (active >= bookingRules.maxActivePerEmail) {
    return {
      message: "You have several upcoming appointments already. Please call us to add more.",
      values,
    };
  }

  const user = await getCurrentUser();
  const endsAt = new Date(startsAt.getTime() + treatment.minutes * 60_000);
  const token = randomBytes(24).toString("base64url");

  let booking = null;
  try {
    for (const room of await roomsFreeAt(treatment.minutes, date, time)) {
      try {
        booking = await db.booking.create({
          data: {
            reference: reference(),
            token,
            treatmentId: treatment.id,
            treatmentName: treatment.name,
            minutes: treatment.minutes,
            price: treatment.price,
            startsAt,
            endsAt,
            blockedUntil: blockedUntil(startsAt, treatment.minutes),
            room,
            name,
            email,
            phone,
            notes: notes || null,
            userId: user?.id,
          },
        });
        break;
      } catch (error) {
        // Someone took this room an instant ago: try the next one.
        if (!isRoomClash(error)) throw error;
      }
    }
  } catch (error) {
    console.error(error);
    return { message: "We could not complete your booking. Please try again.", values };
  }

  if (!booking) {
    return {
      message: "Sorry, that time has just been taken. Please choose another.",
      values: { ...values, time: "" },
    };
  }

  const confirmed = booking;
  after(async () => {
    await Promise.all([sendBookingConfirmation(confirmed), sendAdminNewBooking(confirmed)]);
  });
  redirect(`/booking/${confirmed.token}?new=1`);
}

/** Cancels from the guest's own link, if it is far enough ahead. */
export async function cancelBooking(data: FormData) {
  const token = text(data, "token");
  const booking = await db.booking.findUnique({ where: { token } });
  if (!booking || booking.status !== "CONFIRMED") redirect(`/booking/${token}`);

  if (!canCancelOnline(booking)) redirect(`/booking/${token}`);

  const cancelled = await db.booking.update({
    where: { id: booking.id },
    data: { status: "CANCELLED", cancelledAt: new Date(), cancelledBy: "customer" },
  });
  after(() => sendCancellation(cancelled, "customer"));
  redirect(`/booking/${token}`);
}
