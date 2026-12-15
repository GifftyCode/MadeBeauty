import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { bookingRules } from "@/config/booking";
import { siteConfig } from "@/config/site";
import { getCatalogue } from "@/lib/catalogue";
import { getCurrentUser } from "@/lib/session";
import { addDays, lagosDate } from "@/lib/time";
import { closedDates } from "@/lib/availability";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Book your treatment at MadeBeauty Spa & Skin Clinic online. Choose a day and a time that suits you and get an instant confirmation.",
};

export default function BookPage() {
  return (
    <>
      <PageHero
        crumb="Book"
        lead="Book Your"
        accent="Visit"
        text={`Choose a treatment, a day and a time. Open ${siteConfig.hours.replace("Mon – Sat, ", "Monday to Saturday, ")}.`}
        image="/images/hero/massage.jpg"
        alt="Guest receiving a relaxing back massage"
      />

      <section className="bg-cream py-16 lg:py-24">
        <Container>
          <Suspense fallback={<p className="text-muted">Loading availability…</p>}>
            <Booking />
          </Suspense>
        </Container>
      </section>
    </>
  );
}

/** Reads the visitor's sign-in and today's date, so it lives inside Suspense. */
async function Booking() {
  await connection(); // today's date is only known per request
  const [catalogue, user] = await Promise.all([getCatalogue(), getCurrentUser()]);
  const today = lagosDate(new Date());
  const last = addDays(today, bookingRules.maxAdvanceDays);

  return (
    <BookingFlow
      catalogue={catalogue}
      min={today}
      max={last}
      closedDates={await closedDates(today, last)}
      user={user && { name: user.name, email: user.email, phone: user.phone }}
    />
  );
}
