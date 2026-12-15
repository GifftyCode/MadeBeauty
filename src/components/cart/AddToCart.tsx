"use client";

import { useState } from "react";
import { shopRules } from "@/config/shop";
import { addToCart, useCart } from "@/lib/cart";

type Props = { slug: string; name: string; stock: number };

/** Adds one to the cart, never more than is in stock. */
export function AddToCart({ slug, name, stock }: Props) {
  const lines = useCart();
  const [added, setAdded] = useState(false);
  const limit = Math.min(stock, shopRules.maxPerItem);
  const inCart = lines.find((line) => line.slug === slug)?.quantity ?? 0;

  if (stock <= 0) {
    return (
      <p className="mx-auto mt-3 inline-flex min-h-11 items-center text-xs font-semibold tracking-[0.14em] text-muted uppercase">
        Sold out
      </p>
    );
  }

  return (
    <div className="mt-3">
      <button
        type="button"
        disabled={inCart >= limit}
        onClick={() => {
          addToCart(slug, 1, limit);
          setAdded(true);
        }}
        className="mx-auto inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-clay-700 px-5 text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase transition-colors hover:bg-clay-700 hover:text-ivory disabled:cursor-not-allowed disabled:opacity-50"
      >
        {inCart >= limit ? "Maximum in cart" : "Add to cart"}
        <span className="sr-only">: {name}</span>
      </button>
      <p role="status" className="min-h-5 text-xs text-clay-800">
        {added && inCart > 0 ? `${inCart} in your cart` : ""}
      </p>
      {stock <= 5 && (
        <p className="text-xs text-muted">Only {stock} left</p>
      )}
    </div>
  );
}
