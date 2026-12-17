"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { submitReview } from "@/app/actions/reviews";
import { Button } from "@/components/ui/Button";

const input =
  "mt-2 min-h-11 w-full rounded-xl border border-clay-300 bg-white px-4 text-base font-normal text-espresso-900";
const label = "block text-sm font-semibold text-espresso-900";
const check = "flex gap-3 text-sm leading-6 text-espresso-700";

export function ReviewForm({ token, suggestedName }: { token: string; suggestedName: string }) {
  const [state, action, pending] = useActionState(submitReview, {});
  const [rating, setRating] = useState(0);
  const [canPublish, setCanPublish] = useState(false);

  // Submitted by hand, so React does not clear what was written if a check fails.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => action(data));
  }

  if (state.success) {
    return (
      <p role="status" className="text-espresso-900">
        Thank you. We have your review and we read every one.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <input type="hidden" name="token" value={token} />
      <fieldset>
        <legend className={label}>How was your visit?</legend>
        <div className="mt-2 flex gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <label key={value} className="relative grid size-12 cursor-pointer place-items-center rounded-full has-focus-visible:outline-2 has-focus-visible:outline-clay-700">
              <input
                type="radio"
                name="rating"
                value={value}
                checked={rating === value}
                onChange={() => setRating(value)}
                required
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              <span aria-hidden="true" className={`text-4xl leading-none transition-colors ${value <= rating ? "text-clay-700" : "text-clay-300"}`}>
                ★
              </span>
              <span className="sr-only">{value === 1 ? "1 star" : `${value} stars`}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={label}>
        Your review
        <textarea name="text" required minLength={10} maxLength={600} rows={5} className={`${input} py-3`} />
      </label>

      <label className={label}>
        Name to show
        <input name="displayName" required minLength={2} maxLength={40} defaultValue={suggestedName} className={input} />
      </label>

      <div className="space-y-3">
        <label className={check}>
          <input type="checkbox" name="canPublish" checked={canPublish} onChange={(e) => setCanPublish(e.target.checked)} className="mt-1 size-4 shrink-0 accent-clay-700" />
          <span>You may show my review and this name on your website. Leave this unticked to send it to the team privately.</span>
        </label>
        {canPublish && (
          <label className={check}>
            <input type="checkbox" name="showTreatment" className="mt-1 size-4 shrink-0 accent-clay-700" />
            <span>You may also show which treatment I had.</span>
          </label>
        )}
      </div>

      <p role="alert" className="text-sm text-red-700 empty:hidden">{pending ? "" : state.message}</p>
      <Button type="submit" disabled={pending}>
        {pending ? "Sending" : "Send review"}
      </Button>
    </form>
  );
}
