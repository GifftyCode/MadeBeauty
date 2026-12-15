"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import {
  treatmentCategories,
  treatmentSlug,
} from "@/config/treatments";

const times = ["Morning", "Afternoon", "Evening", "Any time"];
const consultation = "Consultation (not sure what I need)";

const field =
  "mt-2 w-full rounded-2xl border border-clay-300 bg-white px-5 text-base text-espresso-900 placeholder:text-muted";

const toDate = (value: string) =>
  new Date(`${value}T12:00:00`).toLocaleDateString("en-NG", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/**
 * There is no booking system yet, so this prepares a request that the guest
 * sends from their own WhatsApp or email app. Nothing is stored, and nothing
 * is confirmed until the spa replies.
 */
export function BookingForm() {
  const params = useSearchParams();
  const requested = params.get("treatment");
  const initial =
    treatmentCategories
      .flatMap((category) => category.treatments)
      .find((treatment) => treatmentSlug(treatment.name) === requested)
      ?.name ?? (params.get("type") === "consultation" ? consultation : "");

  const dateRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");

  // Earliest date is tomorrow. Set here because the date is only known in the
  // browser.
  useEffect(() => {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    if (dateRef.current) {
      dateRef.current.min = [
        tomorrow.getFullYear(),
        String(tomorrow.getMonth() + 1).padStart(2, "0"),
        String(tomorrow.getDate()).padStart(2, "0"),
      ].join("-");
    }
  }, []);

  function checkDay(value: string) {
    const closed = value && new Date(`${value}T12:00:00`).getDay() === 0;
    dateRef.current?.setCustomValidity(
      closed ? "We are closed on Sundays. Please pick another day." : "",
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLButtonElement | null;
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const notes = get("notes");

    const message = [
      `Hello, I would like to request an appointment.`,
      "",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Treatment: ${get("treatment")}`,
      `Preferred day: ${toDate(get("date"))}`,
      `Preferred time: ${get("time")}`,
      ...(notes ? ["", notes] : []),
    ].join("\n");

    if (submitter?.value === "email") {
      window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(message)}`;
      setStatus("Your email app should open. Press send there to reach us.");
      return;
    }

    window.open(
      `${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener",
    );
    setStatus("WhatsApp should open. Press send there to reach us.");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-espresso-900">
          Your name
          <input
            name="name"
            required
            autoComplete="name"
            className={`${field} min-h-12`}
          />
        </label>
        <label className="block text-sm font-semibold text-espresso-900">
          Phone number
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={`${field} min-h-12`}
          />
        </label>
      </div>

      <label className="block text-sm font-semibold text-espresso-900">
        Treatment
        <select
          name="treatment"
          required
          defaultValue={initial}
          className={`${field} min-h-12`}
        >
          <option value="" disabled>
            Choose a treatment
          </option>
          <option>{consultation}</option>
          {treatmentCategories.map((category) => (
            <optgroup key={category.id} label={categoryLabels[category.id]}>
              {category.treatments.map((treatment) => (
                <option key={treatment.name}>{treatment.name}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-espresso-900">
          Preferred day
          <input
            ref={dateRef}
            name="date"
            type="date"
            required
            onChange={(event) => checkDay(event.target.value)}
            className={`${field} min-h-12`}
          />
        </label>
        <label className="block text-sm font-semibold text-espresso-900">
          Preferred time
          <select name="time" defaultValue="Any time" className={`${field} min-h-12`}>
            {times.map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-semibold text-espresso-900">
        Anything we should know? (Optional)
        <textarea name="notes" rows={4} className={`${field} py-3`} />
      </label>

      <p className="text-sm leading-6 text-muted">
        This is a request, not a confirmed booking. We reply to agree a time.
        Please leave out private medical details; we will go through those at
        your consultation.
      </p>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" value="whatsapp">
          Request on WhatsApp
        </Button>
        <Button type="submit" value="email" variant="outline">
          Request by email
        </Button>
      </div>

      <p role="status" className="min-h-6 text-sm text-clay-800">
        {status}
      </p>
    </form>
  );
}

const categoryLabels: Record<string, string> = {
  "spa-relaxation": "Spa & Relaxation",
  "skin-facials": "Skin & Facials",
  "body-contouring": "Body Contouring",
  "skin-correction": "Scar & Skin Correction",
  "dental-aesthetics": "Teeth Whitening",
  wellness: "IV Drips & Wellness",
};
