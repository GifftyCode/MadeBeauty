import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ClearCart } from "@/components/cart/ClearCart";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { db } from "@/lib/db";
import { formatNaira } from "@/lib/money";

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false, follow: false },
};

// Guests arrive from an emailed link, so every address is new. One example
// address lets the page be built; all others are produced on first visit.
export function generateStaticParams() {
  return [{ token: "example" }];
}

const statusLabels = {
  NEW: "Received",
  PROCESSING: "Being prepared",
  READY: "Ready",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
} as const;

export default function OrderPage({ params, searchParams }: PageProps<"/order/[token]">) {
  return (
    <section className="min-h-[60vh] bg-cream py-12 lg:py-20">
      <Container className="max-w-3xl">
        <Suspense fallback={<p className="text-muted">Loading your order…</p>}>
          <Details params={params} searchParams={searchParams} />
        </Suspense>
      </Container>
    </section>
  );
}

async function Details({
  params,
  searchParams,
}: Pick<PageProps<"/order/[token]">, "params" | "searchParams">) {
  const { token } = await params;
  const fresh = (await searchParams).new === "1";
  const order = await db.order.findUnique({ where: { token }, include: { items: true } });
  if (!order) notFound();

  const delivery = order.fulfilment === "DELIVERY";
  return (
    <div className="rounded-[2.5rem] bg-white p-8 shadow-sm sm:p-12">
      {fresh && <ClearCart />}
      <p className="text-xs font-semibold tracking-[0.18em] text-clay-800 uppercase">
        {statusLabels[order.status]} · {order.reference}
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
        {fresh ? `Thank you, ${order.name.split(" ")[0]}` : "Your order"}
      </h1>
      {fresh && (
        <p className="mt-3 text-muted">
          We have emailed your confirmation to {order.email}. We will call you
          on {order.phone} to arrange {delivery ? "delivery" : "pickup"}.
        </p>
      )}

      <ul className="mt-8 divide-y divide-line border-y border-line">
        {order.items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 py-3">
            <span>
              {item.quantity} × {item.name}{" "}
              <span className="text-sm text-muted">({item.size})</span>
            </span>
            <span>{formatNaira(item.price * item.quantity)}</span>
          </li>
        ))}
        <li className="flex justify-between py-3 text-sm text-muted">
          <span>Delivery</span>
          <span>{order.deliveryFee ? formatNaira(order.deliveryFee) : "Free"}</span>
        </li>
        <li className="flex justify-between py-3 font-display text-2xl font-semibold text-espresso-900">
          <span>Total</span>
          <span>{formatNaira(order.total)}</span>
        </li>
      </ul>

      <dl className="mt-6 space-y-3 text-sm">
        <div>
          <dt className="text-xs tracking-[0.14em] text-muted uppercase">
            {delivery ? "Delivery to" : "Collect from"}
          </dt>
          <dd className="mt-1 text-espresso-900">
            {delivery ? order.address : `${siteConfig.name}, ${siteConfig.address}`}
          </dd>
        </div>
        <div>
          <dt className="text-xs tracking-[0.14em] text-muted uppercase">Payment</dt>
          <dd className="mt-1 text-espresso-900">
            {order.paymentStatus === "PAID"
              ? "Paid"
              : `Pay when you ${delivery ? "receive" : "collect"} your order`}
          </dd>
        </div>
      </dl>

      <p className="mt-8 text-sm leading-6 text-muted">
        To change or cancel an order, please call{" "}
        <a href={siteConfig.phones[0].href} className="font-semibold text-clay-800">
          {siteConfig.phones[0].label}
        </a>
        .
      </p>
      <div className="mt-6">
        <ButtonLink href="/shop" variant="outline">
          Continue shopping
        </ButtonLink>
      </div>
    </div>
  );
}
