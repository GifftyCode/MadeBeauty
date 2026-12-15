import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import {
  adminCancelBooking,
  adminCompleteBooking,
} from "@/app/actions/admin-bookings";
import { Button } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { formatNaira } from "@/lib/money";
import { formatDay, formatTime } from "@/lib/time";

export const metadata: Metadata = { title: "Bookings" };

const views = {
  upcoming: "Upcoming",
  past: "Past",
  cancelled: "Cancelled",
} as const;
type View = keyof typeof views;

export default function AdminBookingsPage({
  searchParams,
}: PageProps<"/admin/bookings">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Bookings searchParams={searchParams} />
    </Suspense>
  );
}

async function Bookings({ searchParams }: Pick<PageProps<"/admin/bookings">, "searchParams">) {
  await requireAdmin();
  const asked = (await searchParams).view;
  const view: View = asked === "past" || asked === "cancelled" ? asked : "upcoming";
  const now = new Date();

  const rows = await db.booking.findMany({
    where:
      view === "cancelled"
        ? { status: "CANCELLED" }
        : view === "past"
          ? { status: { not: "CANCELLED" }, startsAt: { lt: now } }
          : { status: "CONFIRMED", startsAt: { gte: now } },
    orderBy: { startsAt: view === "upcoming" ? "asc" : "desc" },
    take: 200,
  });

  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
        Bookings
      </h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {(Object.keys(views) as View[]).map((key) => (
          <Link
            key={key}
            href={`/admin/bookings?view=${key}`}
            aria-current={key === view ? "page" : undefined}
            className="flex min-h-11 items-center rounded-full border border-clay-300 px-5 text-sm aria-[current=page]:border-clay-700 aria-[current=page]:bg-clay-700 aria-[current=page]:text-ivory"
          >
            {views[key]}
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <p className="mt-8 text-muted">Nothing here yet.</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {rows.map((b) => (
            <li key={b.id} className="rounded-4xl bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
                    {formatDay(b.startsAt)}, {formatTime(b.startsAt)} to {formatTime(b.endsAt)}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-espresso-900">
                    {b.treatmentName}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-espresso-700">
                    {b.name} ·{" "}
                    <a href={`tel:${b.phone}`} className="text-clay-800">
                      {b.phone}
                    </a>{" "}
                    ·{" "}
                    <a href={`mailto:${b.email}`} className="text-clay-800">
                      {b.email}
                    </a>
                  </p>
                  <p className="text-sm text-muted">
                    Room {b.room} · {formatNaira(b.price)} · {b.reference}
                    {b.status === "COMPLETED" && " · Completed"}
                    {b.cancelledBy && ` · Cancelled by ${b.cancelledBy}`}
                  </p>
                  {b.notes && (
                    <p className="mt-2 rounded-2xl bg-cream px-4 py-3 text-sm">{b.notes}</p>
                  )}
                </div>

                {b.status === "CONFIRMED" && (
                  <div className="flex flex-wrap gap-2">
                    {b.startsAt < now && (
                      <form action={adminCompleteBooking}>
                        <input type="hidden" name="id" value={b.id} />
                        <Button type="submit" variant="outline">
                          Mark completed
                        </Button>
                      </form>
                    )}
                    <form action={adminCancelBooking}>
                      <input type="hidden" name="id" value={b.id} />
                      <Button type="submit" variant="dark">
                        Cancel
                      </Button>
                    </form>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
