"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SUNDAY = 0;

const iso = (year: number, month: number, day: number) =>
  new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10);

type Props = {
  /** First and last date that can be chosen, as YYYY-MM-DD. */
  min: string;
  max: string;
  value: string;
  /** Days the spa is shut for a special reason, such as a holiday. */
  closedDates?: string[];
  onChange: (date: string) => void;
};

/** A month view where closed and past days cannot be chosen. */
export function CalendarPicker({ min, max, value, closedDates = [], onChange }: Props) {
  const start = (value || min).split("-").map(Number);
  const [view, setView] = useState({ year: start[0], month: start[1] - 1 });

  const first = new Date(Date.UTC(view.year, view.month, 1));
  const offset = (first.getUTCDay() + 6) % 7; // Monday first
  const days = new Date(Date.UTC(view.year, view.month + 1, 0)).getUTCDate();
  const monthLabel = new Intl.DateTimeFormat("en-NG", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(first);

  const canGoBack = iso(view.year, view.month, 1) > min.slice(0, 8) + "01";
  const canGoOn = iso(view.year, view.month + 1, 1) <= max;
  const step = (by: number) =>
    setView(({ year, month }) => {
      const next = new Date(Date.UTC(year, month + by, 1));
      return { year: next.getUTCFullYear(), month: next.getUTCMonth() };
    });

  const arrow =
    "grid size-11 place-items-center rounded-full border border-clay-300 text-espresso-900 disabled:opacity-30";

  return (
    <div className="rounded-3xl border border-clay-300 bg-white p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={!canGoBack}
          aria-label="Previous month"
          className={arrow}
        >
          ←
        </button>
        <p aria-live="polite" className="font-display text-2xl font-semibold text-espresso-900">
          {monthLabel}
        </p>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={!canGoOn}
          aria-label="Next month"
          className={arrow}
        >
          →
        </button>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center">
        {WEEK.map((day) => (
          <span key={day} className="py-2 text-xs font-semibold tracking-wider text-muted uppercase">
            {day}
          </span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={`gap-${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const date = iso(view.year, view.month, i + 1);
          const closed =
            new Date(`${date}T12:00:00Z`).getUTCDay() === SUNDAY ||
            closedDates.includes(date);
          const disabled = closed || date < min || date > max;
          const selected = date === value;
          return (
            <button
              key={date}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              aria-label={new Intl.DateTimeFormat("en-NG", {
                dateStyle: "full",
                timeZone: "UTC",
              }).format(new Date(`${date}T12:00:00Z`)) + (closed ? ", closed" : "")}
              onClick={() => onChange(date)}
              className={cn(
                "grid aspect-square min-h-10 place-items-center rounded-full text-sm transition-colors",
                selected
                  ? "bg-clay-700 font-semibold text-ivory"
                  : "text-espresso-900 hover:bg-blush",
                disabled && "text-muted/50 line-through hover:bg-transparent",
              )}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-muted">Closed on Sundays and on the days crossed out.</p>
    </div>
  );
}
