"use client";

import { ButtonLink } from "@/components/ui/Button";
import { countItems, useCart } from "@/lib/cart";

/** A bar at the foot of the shop once the cart has something in it. */
export function CartBar() {
  const count = countItems(useCart());
  if (count === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 py-3 shadow-soft backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
        <p role="status" className="text-sm text-espresso-900">
          {count} {count === 1 ? "item" : "items"} in your cart
        </p>
        <ButtonLink href="/cart">View cart</ButtonLink>
      </div>
    </div>
  );
}
