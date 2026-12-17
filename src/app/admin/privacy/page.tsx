import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { formatDay, formatTime } from "@/lib/time";

export const metadata: Metadata = { title: "Privacy log" };

export default function PrivacyLogPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Log />
    </Suspense>
  );
}

async function Log() {
  await connection();
  await requireAdmin();
  const rows = await db.dataRequest.findMany({ orderBy: { createdAt: "desc" }, take: 200 });

  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
        Privacy log
      </h1>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        A record of customers downloading or deleting their data. It holds no
        personal details, only a short code, so it can be shown if the
        regulator asks.
      </p>
      {rows.length === 0 ? (
        <p className="mt-8 text-muted">Nothing yet.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {rows.map((row) => (
            <li key={row.id} className="rounded-4xl bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
                {row.type === "DELETION" ? "Account deleted" : "Data downloaded"} · code {row.ref}
              </p>
              <p className="mt-1 text-sm text-muted">
                {formatDay(row.createdAt)}, {formatTime(row.createdAt)}
              </p>
              {row.details && <p className="mt-2 text-sm text-espresso-700">{row.details}</p>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
