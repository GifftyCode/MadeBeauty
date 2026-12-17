"use client";

import Link from "next/link";
import { useActionState } from "react";
import { subscribe } from "@/app/actions/newsletter";
import { Button } from "@/components/ui/Button";

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, {});

  return (
    <>
      <form
        action={action}
        className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className="min-h-12 grow rounded-full border border-clay-300 bg-white px-6 text-espresso-900 placeholder:text-muted"
        />
        {/* Left empty by people. Bots tend to fill it in. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <Button type="submit" disabled={pending} className="rounded-full">
          {pending ? "Joining" : "Subscribe"}
        </Button>
      </form>
      <p
        role="status"
        className={`mt-4 min-h-6 text-sm ${state.message && !state.success ? "text-red-700" : "text-clay-800"}`}
      >
        {state.message}
      </p>
      <p className="mt-1 text-xs text-espresso-700">
        You can unsubscribe at any time. See our{" "}
        <Link href="/privacy" className="underline">
          privacy policy
        </Link>
        .
      </p>
    </>
  );
}
