import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { advanceOrder, cancelOrder, markOrderPaid } from "@/app/actions/admin-shop";
import { Button } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { formatNaira } from "@/lib/money";
import { formatDay, formatTime } from "@/lib/time";

export const metadata: Metadata = { title: "Orders" };

const views = { open: "Open", completed: "Completed", cancelled: "Cancelled" } as const;
type View = keyof typeof views;
const nextLabel = { NEW: "Start preparing", PROCESSING: "Mark ready", READY: "Mark completed" } as const;

export default function AdminOrdersPage({ searchParams }: PageProps<"/admin/orders">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Orders searchParams={searchParams} />
    </Suspense>
  );
}

async function Orders({ searchParams }: Pick<PageProps<"/admin/orders">, "searchParams">) {
  await connection();
  await requireAdmin();
  const asked = (await searchParams).view;
  const view: View = asked === "completed" || asked === "cancelled" ? asked : "open";
  const rows = await db.order.findMany({
    where: {
      status:
        view === "open"
          ? { in: ["NEW", "PROCESSING", "READY"] }
          : view === "completed"
            ? "COMPLETED"
            : "CANCELLED",
    },
    include: { items: true },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">Orders</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {(Object.keys(views) as View[]).map((key) => (
          <Link
            key={key}
            href={`/admin/orders?view=${key}`}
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
          {rows.map((o) => (
            <li key={o.id} className="rounded-4xl bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
                    {o.reference} · {o.status} · {o.paymentStatus === "PAID" ? "Paid" : "Unpaid"} ·{" "}
                    {o.fulfilment === "DELIVERY" ? "Delivery" : "Pickup"}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {formatDay(o.createdAt)}, {formatTime(o.createdAt)}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-espresso-700">
                    {o.name} ·{" "}
                    <a href={`tel:${o.phone}`} className="text-clay-800">{o.phone}</a> ·{" "}
                    <a href={`mailto:${o.email}`} className="text-clay-800">{o.email}</a>
                  </p>
                  {o.address && <p className="text-sm text-espresso-700">Deliver to: {o.address}</p>}
                  <ul className="mt-3 text-sm">
                    {o.items.map((item) => (
                      <li key={item.id}>
                        {item.quantity} × {item.name} ({item.size}), {formatNaira(item.price * item.quantity)}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-semibold text-espresso-900">
                    Total {formatNaira(o.total)}
                    {o.deliveryFee > 0 && <span className="font-normal text-muted"> (includes delivery {formatNaira(o.deliveryFee)})</span>}
                  </p>
                  {o.notes && <p className="mt-2 rounded-2xl bg-cream px-4 py-3 text-sm">{o.notes}</p>}
                </div>

                {(o.status === "NEW" || o.status === "PROCESSING" || o.status === "READY") && (
                  <div className="flex flex-wrap gap-2">
                    <form action={advanceOrder}>
                      <input type="hidden" name="id" value={o.id} />
                      <Button type="submit">{nextLabel[o.status]}</Button>
                    </form>
                    {o.paymentStatus === "UNPAID" && (
                      <form action={markOrderPaid}>
                        <input type="hidden" name="id" value={o.id} />
                        <Button type="submit" variant="outline">Mark paid</Button>
                      </form>
                    )}
                    <form action={cancelOrder}>
                      <input type="hidden" name="id" value={o.id} />
                      <Button type="submit" variant="dark">Cancel</Button>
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
