import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { deleteClosure } from "@/app/actions/closures";
import { ClosureForm } from "@/components/admin/ClosureForm";
import { Button } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { formatDay, formatTime } from "@/lib/time";

export const metadata: Metadata = { title: "Closures" };

export default function ClosuresPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Closures />
    </Suspense>
  );
}

/** "Friday, 25 December 2026" or "Friday, 25 December 2026 to Saturday, 26 December 2026". */
function days(first: Date, last: Date) {
  const a = formatDay(first);
  const b = formatDay(last);
  return a === b ? a : `${a} to ${b}`;
}

const card = "rounded-4xl bg-white p-6 shadow-sm sm:p-8";

async function Closures() {
  await connection();
  await requireAdmin();
  const closures = await db.closure.findMany({
    where: { endsAt: { gt: new Date() } },
    orderBy: { startsAt: "asc" },
  });

  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
        Closures
      </h1>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        Block a day, a few hours or a single room, for a holiday, leave or
        maintenance. Guests cannot book into these times. Bookings already made
        are not cancelled, so check them under Bookings.
      </p>

      <div className={`${card} mt-8`}>
        <h2 className="mb-5 font-display text-2xl font-semibold">Add a closure</h2>
        <ClosureForm />
      </div>

      <h2 className="mt-10 font-display text-3xl font-semibold text-espresso-900">
        Coming up
      </h2>
      {closures.length === 0 ? (
        <p className="mt-4 text-muted">No closures planned.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {closures.map((c) => {
            // Lagos midnight is 23:00 UTC, so both ends there means whole days.
            const wholeDays =
              c.startsAt.getUTCHours() === 23 && c.endsAt.getUTCHours() === 23;
            return (
              <li key={c.id} className={`${card} flex flex-wrap items-center justify-between gap-4`}>
                <div>
                  <p className="font-display text-xl font-semibold text-espresso-900">
                    {c.room === null ? "Whole spa" : `Room ${c.room}`}
                    {c.reason && <span className="font-normal text-muted"> · {c.reason}</span>}
                  </p>
                  <p className="text-sm text-muted">
                    {wholeDays
                      ? days(c.startsAt, new Date(c.endsAt.getTime() - 1))
                      : `${formatDay(c.startsAt)}, ${formatTime(c.startsAt)} to ${formatTime(c.endsAt)}`}
                  </p>
                </div>
                <form action={deleteClosure}>
                  <input type="hidden" name="id" value={c.id} />
                  <Button type="submit" variant="outline">
                    Remove
                  </Button>
                </form>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
