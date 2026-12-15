"use client";

import { useSearchParams } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { createBooking, getAvailableSlots, type Slot } from "@/app/actions/booking";
import { Field } from "@/components/auth/Field";
import { Button } from "@/components/ui/Button";
import { serviceCategories } from "@/config/services";
import type { Treatment } from "@/config/treatments";
import { cn } from "@/lib/cn";
import { formatNaira } from "@/lib/money";
import { CalendarPicker } from "./CalendarPicker";

type Props = {
  catalogue: { id: string; treatments: Treatment[] }[];
  /** Earliest and latest bookable date, worked out on the server. */
  min: string;
  max: string;
  closedDates: string[];
  user: { name: string; email: string; phone: string } | null;
};

const heading = "font-display text-2xl font-semibold text-espresso-900";
const step = "flex size-8 items-center justify-center rounded-full bg-clay-700 text-sm text-ivory";

const longDate = (date: string) =>
  new Intl.DateTimeFormat("en-NG", { dateStyle: "full", timeZone: "UTC" }).format(
    new Date(`${date}T12:00:00Z`),
  );

export function BookingFlow({ catalogue, min, max, closedDates, user }: Props) {
  const params = useSearchParams();
  const all = catalogue.flatMap((category) => category.treatments);
  const requested = params.get("treatment");
  const initial =
    all.find((treatment) => treatment.slug === requested)?.slug ??
    (params.get("type") === "consultation"
      ? (all.find((treatment) => /consultation/i.test(treatment.name))?.slug ?? "")
      : "");

  const [state, action, pending] = useActionState(createBooking, {});
  const [slug, setSlug] = useState(state.values?.treatment ?? initial);
  const [date, setDate] = useState(state.values?.date ?? "");
  const [time, setTime] = useState(state.values?.time ?? "");
  const [result, setResult] = useState<{ key: string; times: Slot[] } | null>(null);

  const key = `${slug}|${date}`;
  const chosen = all.find((treatment) => treatment.slug === slug);
  const loading = Boolean(slug && date && result?.key !== key);
  const times = result?.key === key ? result.times : [];

  // Load free times whenever the treatment or date changes, and again after a
  // failed attempt, because that is when a time has usually just been taken.
  useEffect(() => {
    if (!slug || !date) return;
    let stale = false;
    getAvailableSlots(slug, date).then((found) => {
      if (stale) return;
      setResult({ key: `${slug}|${date}`, times: found });
      setTime((current) => (found.some((slot) => slot.value === current) ? current : ""));
    });
    return () => {
      stale = true;
    };
  }, [slug, date, state]);

  const label = times.find((slot) => slot.value === time)?.label;

  return (
    <form action={action} className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <div className="space-y-10">
        <section aria-labelledby="b-treatment">
          <h2 id="b-treatment" className={`${heading} flex items-center gap-3`}>
            <span className={step}>1</span> Choose a treatment
          </h2>
          <select
            name="treatment"
            required
            value={slug}
            onChange={(event) => {
              setSlug(event.target.value);
              setTime("");
            }}
            aria-label="Treatment"
            className="mt-4 min-h-12 w-full rounded-2xl border border-clay-300 bg-white px-5 text-base text-espresso-900"
          >
            <option value="" disabled>
              Choose a treatment
            </option>
            {catalogue.map((category) => (
              <optgroup
                key={category.id}
                label={serviceCategories.find((c) => c.id === category.id)?.title}
              >
                {category.treatments.map((treatment) => (
                  <option key={treatment.slug} value={treatment.slug}>
                    {treatment.name} ({treatment.minutes} mins)
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </section>

        <section aria-labelledby="b-date">
          <h2 id="b-date" className={`${heading} flex items-center gap-3`}>
            <span className={step}>2</span> Pick a day
          </h2>
          <div className="mt-4 max-w-md">
            <CalendarPicker
              min={min}
              max={max}
              value={date}
              closedDates={closedDates}
              onChange={(next) => {
                setDate(next);
                setTime("");
              }}
            />
          </div>
          <input type="hidden" name="date" value={date} />
        </section>

        <section aria-labelledby="b-time">
          <h2 id="b-time" className={`${heading} flex items-center gap-3`}>
            <span className={step}>3</span> Choose a time
          </h2>
          <div className="mt-4 min-h-14" aria-live="polite">
            {!slug || !date ? (
              <p className="text-muted">Choose a treatment and a day to see free times.</p>
            ) : loading ? (
              <p className="text-muted">Checking availability…</p>
            ) : times.length === 0 ? (
              <p className="text-muted">
                No times are free on this day. Please try another day.
              </p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {times.map((slot) => (
                  <li key={slot.value}>
                    <label
                      className={cn(
                        "flex min-h-11 cursor-pointer items-center rounded-full border px-5 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2",
                        time === slot.value
                          ? "border-clay-700 bg-clay-700 text-ivory"
                          : "border-clay-300 bg-white text-espresso-900 hover:bg-blush",
                      )}
                    >
                      <input
                        type="radio"
                        name="time"
                        value={slot.value}
                        checked={time === slot.value}
                        onChange={() => setTime(slot.value)}
                        required
                        className="sr-only"
                      />
                      {slot.label}
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section aria-labelledby="b-details">
          <h2 id="b-details" className={`${heading} flex items-center gap-3`}>
            <span className={step}>4</span> Your details
          </h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Field
              label="Full name"
              name="name"
              autoComplete="name"
              required
              defaultValue={state.values?.name ?? user?.name}
              error={state.errors?.name}
            />
            <Field
              label="Phone number"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              defaultValue={state.values?.phone ?? user?.phone}
              error={state.errors?.phone}
            />
            <div className="sm:col-span-2">
              <Field
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue={state.values?.email ?? user?.email}
                error={state.errors?.email}
                hint="Your confirmation and calendar invitation are sent here."
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notes" className="block text-sm font-semibold text-espresso-900">
                Anything we should know? (Optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                maxLength={500}
                defaultValue={state.values?.notes}
                className="mt-2 w-full rounded-2xl border border-clay-300 bg-white px-5 py-3 text-base text-espresso-900"
              />
              <p className="mt-1.5 text-sm text-muted">
                Please leave out private medical details. We will go through
                those at your consultation.
              </p>
            </div>
          </div>
          {/* Real visitors never see this field. */}
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
        </section>
      </div>

      <aside className="self-start rounded-[2rem] bg-espresso-900 p-8 text-ivory shadow-soft lg:sticky lg:top-28">
        <h2 className="font-display text-3xl font-semibold">Your booking</h2>
        <dl className="mt-5">
          {[
            ["Treatment", chosen?.name],
            ["Duration", chosen && `About ${chosen.minutes} minutes`],
            ["Day", date && longDate(date)],
            ["Time", label],
            ["Price", chosen && formatNaira(chosen.price)],
          ].map(([k, v]) => (
            <div key={k} className="border-t border-white/15 py-3">
              <dt className="text-xs tracking-[0.14em] text-ivory/70 uppercase">{k}</dt>
              <dd className="mt-1 min-h-6">{v || "Not chosen yet"}</dd>
            </div>
          ))}
        </dl>

        <p role="alert" className="mt-4 min-h-6 text-sm text-champagne">
          {state.message}
        </p>
        <Button
          type="submit"
          variant="light"
          disabled={pending || !slug || !date || !time}
          className="mt-2 w-full"
        >
          {pending ? "Booking" : "Confirm booking"}
        </Button>
        <p className="mt-4 text-sm leading-6 text-ivory/70">
          Your appointment is confirmed straight away, and we email you a
          calendar invitation. The price is confirmed at your visit.
        </p>
      </aside>
    </form>
  );
}
