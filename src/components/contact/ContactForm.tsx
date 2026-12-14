"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

const topics = [
  "Booking an appointment",
  "A question about a treatment",
  "Ordering a product",
  "A consultation",
  "Membership",
  "Something else",
];

const field =
  "mt-2 w-full rounded-2xl border border-clay-300 bg-white px-5 text-base text-espresso-900 placeholder:text-muted";

/**
 * There is no mail server yet, so the message is handed to the visitor's own
 * WhatsApp or email app. Nothing is stored on the site.
 */
export function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLButtonElement | null;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const topic = String(data.get("topic"));
    const message = `Hello, my name is ${name}.\n\n${String(data.get("message")).trim()}`;

    if (submitter?.value === "email") {
      window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(message)}`;
      setStatus("Your email app should open. Press send there to reach us.");
      return;
    }

    window.open(
      `${siteConfig.whatsapp}?text=${encodeURIComponent(`${topic}\n\n${message}`)}`,
      "_blank",
      "noopener",
    );
    setStatus("WhatsApp should open. Press send there to reach us.");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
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
        What is it about?
        <select name="topic" className={`${field} min-h-12`}>
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-semibold text-espresso-900">
        Your message
        <textarea name="message" required rows={5} className={`${field} py-3`} />
      </label>

      <p className="text-sm leading-6 text-muted">
        Please leave out private medical details. We will go through those in
        your consultation.
      </p>

      <div className="flex flex-wrap gap-3">
        <Button type="submit" value="whatsapp">
          Send on WhatsApp
        </Button>
        <Button type="submit" value="email" variant="outline">
          Send by email
        </Button>
      </div>

      <p role="status" className="min-h-6 text-sm text-clay-800">
        {status}
      </p>
    </form>
  );
}
