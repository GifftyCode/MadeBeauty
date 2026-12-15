"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { placeOrder } from "@/app/actions/shop";
import { Field } from "@/components/auth/Field";
import { Button, ButtonLink } from "@/components/ui/Button";
import { shopRules } from "@/config/shop";
import { siteConfig } from "@/config/site";
import { useCart, useCartReady } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatNaira } from "@/lib/money";
import type { CartProduct } from "./CartView";

type Props = {
  products: CartProduct[];
  user: { name: string; email: string; phone: string } | null;
};

const choice =
  "flex cursor-pointer gap-3 rounded-2xl border p-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-2";

export function CheckoutForm({ products, user }: Props) {
  const ready = useCartReady();
  const lines = useCart();
  const [state, action, pending] = useActionState(placeOrder, {});
  const [delivery, setDelivery] = useState(state.values?.fulfilment === "DELIVERY");

  if (!ready) return <p className="text-muted">Loading…</p>;

  const rows = lines.flatMap((line) => {
    const product = products.find((item) => item.slug === line.slug);
    return product ? [{ line, product }] : [];
  });
  if (rows.length === 0) {
    return (
      <div className="py-10 text-center">
        <p className="text-lg text-espresso-700">Your cart is empty.</p>
        <ButtonLink href="/shop" className="mt-8">
          Browse the shop
        </ButtonLink>
      </div>
    );
  }

  const subtotal = rows.reduce((sum, { line, product }) => sum + product.price * line.quantity, 0);
  const fee = delivery ? shopRules.deliveryFee : 0;

  return (
    <form action={action} className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
      <input type="hidden" name="cart" value={JSON.stringify(lines)} />
      <div className="space-y-10">
        <section aria-labelledby="c-contact" className="space-y-5">
          <h2 id="c-contact" className="font-display text-2xl font-semibold text-espresso-900">
            Your details
          </h2>
          <Field label="Full name" name="name" autoComplete="name" required defaultValue={state.values?.name ?? user?.name} error={state.errors?.name} />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email ?? user?.email} error={state.errors?.email} hint="Your order confirmation is sent here." />
            <Field label="Phone number" name="phone" type="tel" autoComplete="tel" required defaultValue={state.values?.phone ?? user?.phone} error={state.errors?.phone} />
          </div>
        </section>

        <fieldset className="space-y-3">
          <legend className="mb-3 font-display text-2xl font-semibold text-espresso-900">
            Pickup or delivery
          </legend>
          <label className={cn(choice, !delivery ? "border-clay-700 bg-white" : "border-clay-300")}>
            <input type="radio" name="fulfilment" value="PICKUP" checked={!delivery} onChange={() => setDelivery(false)} className="mt-1 accent-clay-700" />
            <span>
              <span className="block font-semibold text-espresso-900">Pick up at the spa (free)</span>
              <span className="text-sm text-muted">{siteConfig.address}</span>
            </span>
          </label>
          <label className={cn(choice, delivery ? "border-clay-700 bg-white" : "border-clay-300")}>
            <input type="radio" name="fulfilment" value="DELIVERY" checked={delivery} onChange={() => setDelivery(true)} className="mt-1 accent-clay-700" />
            <span>
              <span className="block font-semibold text-espresso-900">
                Delivery within {shopRules.deliveryArea} ({formatNaira(shopRules.deliveryFee)})
              </span>
              <span className="text-sm text-muted">We call you to arrange a time.</span>
            </span>
          </label>
          {delivery && (
            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-espresso-900">
                Delivery address
              </label>
              <textarea
                id="address"
                name="address"
                rows={3}
                required
                maxLength={300}
                defaultValue={state.values?.address}
                aria-invalid={state.errors?.address ? true : undefined}
                className="mt-2 w-full rounded-2xl border border-clay-300 bg-white px-5 py-3 text-base text-espresso-900"
              />
              {state.errors?.address && <p className="mt-1.5 text-sm text-red-700">{state.errors.address}</p>}
            </div>
          )}
        </fieldset>

        <section aria-labelledby="c-pay" className="space-y-3">
          <h2 id="c-pay" className="font-display text-2xl font-semibold text-espresso-900">
            Payment
          </h2>
          <p className="rounded-2xl border border-clay-700 bg-white p-4 text-espresso-900">
            Pay when you {delivery ? "receive" : "collect"} your order, by cash
            or bank transfer. Online card payment is coming soon.
          </p>
          <label htmlFor="notes" className="block pt-2 text-sm font-semibold text-espresso-900">
            Anything we should know? (Optional)
          </label>
          <textarea id="notes" name="notes" rows={2} maxLength={300} defaultValue={state.values?.notes} className="w-full rounded-2xl border border-clay-300 bg-white px-5 py-3 text-base text-espresso-900" />
        </section>
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      <aside className="self-start rounded-[2rem] bg-espresso-900 p-8 text-ivory shadow-soft lg:sticky lg:top-28">
        <h2 className="font-display text-3xl font-semibold">Order summary</h2>
        <ul className="mt-5 divide-y divide-white/15 border-y border-white/15">
          {rows.map(({ line, product }) => (
            <li key={line.slug} className="flex justify-between gap-4 py-3 text-sm">
              <span>
                {line.quantity} × {product.name}
              </span>
              <span>{formatNaira(product.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex justify-between text-sm">
          <span>Delivery</span>
          <span>{fee ? formatNaira(fee) : "Free"}</span>
        </p>
        <p className="mt-2 flex justify-between font-display text-2xl font-semibold">
          <span>Total</span>
          <span>{formatNaira(subtotal + fee)}</span>
        </p>
        <p role="alert" className="mt-4 min-h-6 text-sm text-champagne">
          {state.message}
          {state.message && (
            <>
              {" "}
              <Link href="/cart" className="underline">
                Review cart
              </Link>
            </>
          )}
        </p>
        <Button type="submit" variant="light" disabled={pending} className="mt-2 w-full">
          {pending ? "Placing order" : "Place order"}
        </Button>
        <p className="mt-4 text-sm leading-6 text-ivory/70">
          The final total is confirmed from our current prices when you place
          the order.
        </p>
      </aside>
    </form>
  );
}
