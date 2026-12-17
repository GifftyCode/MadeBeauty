import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { cancelBooking } from "@/app/actions/booking";
import { ReviewForm } from "@/components/booking/ReviewForm";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { bookingRules } from "@/config/booking";
import { siteConfig } from "@/config/site";
import { canCancelOnline } from "@/lib/booking-policy";
import { calendarEvent } from "@/lib/booking-emails";
import { db } from "@/lib/db";
import { googleCalendarUrl } from "@/lib/ics";
import { formatNaira } from "@/lib/money";
import { formatDay, formatTime } from "@/lib/time";

export const metadata: Metadata = {
  title: "Your booking",
  robots: { index: false, follow: false },
};

// Guests arrive from an emailed link, so every address is new. One example
// address lets the page be built; all others are produced on first visit.
export function generateStaticParams() {
  return [{ token: "example" }];
}

export default function BookingPage({
  params,
  searchParams,
}: PageProps<"/booking/[token]">) {
  return (
    <section className="min-h-[60vh] bg-cream py-12 lg:py-20">
      <Container className="max-w-3xl">
        <Suspense fallback={<p className="text-muted">Loading your booking…</p>}>
          <Details params={params} searchParams={searchParams} />
        </Suspense>
      </Container>
    </section>
  );
}

async function Details({
  params,
  searchParams,
}: Pick<PageProps<"/booking/[token]">, "params" | "searchParams">) {
  await connection(); // cancellation depends on the current time
  const { token } = await params;
  const fresh = (await searchParams).new === "1";
  const booking = await db.booking.findUnique({
    where: { token },
    include: { review: { select: { id: true } } },
  });
  if (!booking) notFound();

  const cancelled = booking.status === "CANCELLED";
  const canCancel = canCancelOnline(booking);
  const rows = [
    ["Treatment", booking.treatmentName],
    ["Day", formatDay(booking.startsAt)],
    ["Time", `${formatTime(booking.startsAt)} to ${formatTime(booking.endsAt)}`],
    ["Where", `${siteConfig.name}, ${siteConfig.address}`],
    ["Price", `${formatNaira(booking.price)} (confirmed at your visit)`],
    ["Reference", booking.reference],
  ];

  return (
    <div className="rounded-[2.5rem] bg-white p-8 shadow-sm sm:p-12">
      <p className="text-xs font-semibold tracking-[0.18em] text-clay-800 uppercase">
        {cancelled ? "Cancelled" : booking.status === "COMPLETED" ? "Completed" : "Confirmed"}
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
        {cancelled
          ? "This appointment was cancelled"
          : fresh
            ? `You're booked, ${booking.name.split(" ")[0]}`
            : "Your appointment"}
      </h1>
      {fresh && !cancelled && (
        <p className="mt-3 text-muted">
          We have emailed your confirmation and a calendar invitation to{" "}
          {booking.email}.
        </p>
      )}

      <dl className="mt-8">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-t border-line py-3 sm:grid-cols-[9rem_1fr]">
            <dt className="text-xs tracking-[0.14em] text-muted uppercase">{k}</dt>
            <dd className="text-espresso-900">{v}</dd>
          </div>
        ))}
      </dl>

      {!cancelled && booking.status === "CONFIRMED" && (
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={`/booking/${token}/calendar.ics`} prefetch={false}>
            Add to calendar
          </ButtonLink>
          <ButtonLink
            href={googleCalendarUrl(calendarEvent(booking))}
            target="_blank"
            rel="noreferrer"
            variant="outline"
          >
            Google Calendar
          </ButtonLink>
        </div>
      )}

      {canCancel && (
        <form action={cancelBooking} className="mt-10 border-t border-line pt-6">
          <input type="hidden" name="token" value={token} />
          <p className="mb-4 text-sm leading-6 text-muted">
            You can cancel online until {bookingRules.cancelUntilHoursBefore}{" "}
            hours before your appointment.
          </p>
          <Button type="submit" variant="outline">
            Cancel appointment
          </Button>
        </form>
      )}
      {booking.status === "CONFIRMED" && !canCancel && (
        <p className="mt-10 border-t border-line pt-6 text-sm leading-6 text-muted">
          To change or cancel this appointment, please call{" "}
          <a href={siteConfig.phones[0].href} className="font-semibold text-clay-800">
            {siteConfig.phones[0].label}
          </a>
          .
        </p>
      )}
      {booking.status === "COMPLETED" && (
        <div id="review" className="mt-10 scroll-mt-28 border-t border-line pt-8">
          <h2 className="mb-5 font-display text-3xl font-semibold text-espresso-900">
            {booking.review ? "Thank you for your review" : "Tell us how it went"}
          </h2>
          {booking.review ? (
            <p className="text-muted">We have it, and we read every one.</p>
          ) : (
            <ReviewForm token={token} suggestedName={booking.name.split(" ")[0]} />
          )}
        </div>
      )}
      {cancelled && (
        <div className="mt-8">
          <ButtonLink href="/book">Book another time</ButtonLink>
        </div>
      )}
    </div>
  );
}
