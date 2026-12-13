"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

/** No mailing service is connected yet, so nothing is sent or stored. */
export function NewsletterForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className="min-h-12 grow rounded-full border border-clay-300 bg-white px-6 text-espresso-900 placeholder:text-muted"
        />
        <Button type="submit" className="rounded-full">
          Subscribe
        </Button>
      </form>
      <p role="status" className="mt-4 min-h-6 text-sm text-clay-800">
        {submitted &&
          "Sign-ups are not open yet, so your email has not been saved. Please check back soon."}
      </p>
    </>
  );
}
