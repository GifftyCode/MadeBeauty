"use client";

import { useActionState, useState } from "react";
import { createClosure } from "@/app/actions/closures";
import { Button } from "@/components/ui/Button";
import { bookingRules } from "@/config/booking";

const input =
  "mt-1 min-h-11 w-full rounded-xl border border-clay-300 bg-white px-3 text-sm text-espresso-900";
const label = "block text-xs font-semibold text-espresso-900";

export function ClosureForm() {
  const [state, action, pending] = useActionState(createClosure, {});
  const [allDay, setAllDay] = useState(true);

  return (
    <form
      action={action}
      onReset={() => setAllDay(true)}
      className="grid gap-3 sm:grid-cols-6"
    >
      <label className={`${label} sm:col-span-3`}>
        What is closed?
        <select name="room" defaultValue="all" className={input}>
          <option value="all">The whole spa</option>
          {Array.from({ length: bookingRules.rooms }, (_, i) => (
            <option key={i} value={i + 1}>
              Room {i + 1} only
            </option>
          ))}
        </select>
      </label>
      <label className={`${label} sm:col-span-3`}>
        Reason (only the team sees this)
        <input name="reason" maxLength={120} placeholder="Public holiday" className={input} />
      </label>

      <label className={`${label} sm:col-span-2`}>
        {allDay ? "From" : "Date"}
        <input name="start" type="date" required className={input} />
      </label>
      {allDay && (
        <label className={`${label} sm:col-span-2`}>
          To (leave empty for one day)
          <input name="end" type="date" className={input} />
        </label>
      )}
      {!allDay && (
        <>
          <label className={`${label} sm:col-span-2`}>
            From time
            <input name="from" type="time" defaultValue={bookingRules.opens} className={input} />
          </label>
          <label className={`${label} sm:col-span-2`}>
            Until
            <input name="to" type="time" defaultValue={bookingRules.closes} className={input} />
          </label>
        </>
      )}

      <div className="flex flex-wrap items-center gap-4 sm:col-span-6">
        <label className="flex items-center gap-2 text-sm text-espresso-700">
          <input
            type="checkbox"
            name="allDay"
            defaultChecked
            onChange={(event) => setAllDay(event.target.checked)}
            className="size-4 accent-clay-700"
          />
          Closed all day
        </label>
        <Button type="submit" disabled={pending} className="ml-auto">
          {pending ? "Saving" : "Add closure"}
        </Button>
      </div>
      <p role="status" className={`text-sm sm:col-span-6 ${state.success ? "text-clay-800" : "text-red-700"}`}>
        {state.message}
      </p>
    </form>
  );
}
