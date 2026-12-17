import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { removeSubscriber } from "@/app/actions/newsletter";
import { Button, ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { formatDay } from "@/lib/time";

export const metadata: Metadata = { title: "Subscribers" };

export default function SubscribersPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Subscribers />
    </Suspense>
  );
}

async function Subscribers() {
  await connection();
  await requireAdmin();
  const [count, rows] = await Promise.all([
    db.subscriber.count(),
    db.subscriber.findMany({ orderBy: { createdAt: "desc" }, take: 200 }),
  ]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">Subscribers</h1>
        {count > 0 && (
          <ButtonLink href="/admin/subscribers/export" prefetch={false} variant="outline" download>
            Download list
          </ButtonLink>
        )}
      </div>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        People who joined from the newsletter box on the homepage. The download
        includes each person&apos;s unsubscribe link, which belongs in every
        email you send them.
      </p>

      {count === 0 ? (
        <p className="mt-8 text-muted">No one has subscribed yet.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {rows.map((row) => (
            <li key={row.id} className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-5 shadow-sm">
              <span className="min-w-0">
                <span className="block break-all font-semibold text-espresso-900">{row.email}</span>
                <span className="text-xs text-muted">Joined {formatDay(row.createdAt)}</span>
              </span>
              <form action={removeSubscriber}>
                <input type="hidden" name="id" value={row.id} />
                <Button type="submit" variant="outline">Remove</Button>
              </form>
            </li>
          ))}
        </ul>
      )}
      {count > rows.length && (
        <p className="mt-4 text-sm text-muted">Showing the newest {rows.length} of {count}. The download has everyone.</p>
      )}
    </>
  );
}
