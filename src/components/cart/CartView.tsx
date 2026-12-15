"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { shopRules } from "@/config/shop";
import { setQuantity, useCart, useCartReady } from "@/lib/cart";
import { formatNaira } from "@/lib/money";

export type CartProduct = {
  slug: string;
  name: string;
  size: string;
  price: number;
  image: string;
  alt: string;
  stock: number;
};

const stepper =
  "grid size-10 place-items-center rounded-full border border-clay-300 text-espresso-900 disabled:opacity-30";

export function CartView({ products }: { products: CartProduct[] }) {
  const ready = useCartReady();
  const lines = useCart();

  if (!ready) return <p className="text-muted">Loading your cart…</p>;

  const rows = lines.map((line) => ({
    line,
    product: products.find((product) => product.slug === line.slug),
  }));
  const subtotal = rows.reduce(
    (sum, { line, product }) => sum + (product ? product.price * line.quantity : 0),
    0,
  );
  const blocked = rows.some(
    ({ line, product }) => !product || product.stock < line.quantity,
  );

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

  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
      <ul className="divide-y divide-line rounded-4xl bg-white px-6 shadow-sm sm:px-8">
        {rows.map(({ line, product }) => {
          const limit = product ? Math.min(product.stock, shopRules.maxPerItem) : 0;
          const short = product && product.stock < line.quantity;
          return (
            <li key={line.slug} className="flex gap-4 py-6">
              {product && (
                <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-cream">
                  <Image src={product.image} alt={product.alt} fill sizes="6rem" className="object-cover" />
                </div>
              )}
              <div className="grow">
                <p className="font-display text-xl font-semibold text-espresso-900">
                  {product?.name ?? "No longer available"}
                </p>
                {product && <p className="text-sm text-muted">{product.size}</p>}
                {(short || !product) && (
                  <p role="alert" className="mt-1 text-sm text-red-700">
                    {product
                      ? product.stock === 0
                        ? "Sold out. Please remove it."
                        : `Only ${product.stock} left. Please lower the quantity.`
                      : "Please remove it from your cart."}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  {product && (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label={`Fewer ${product.name}`}
                        onClick={() => setQuantity(line.slug, line.quantity - 1)}
                        className={stepper}
                      >
                        −
                      </button>
                      <span aria-live="polite" className="w-6 text-center">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`More ${product.name}`}
                        disabled={line.quantity >= limit}
                        onClick={() => setQuantity(line.slug, line.quantity + 1)}
                        className={stepper}
                      >
                        +
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setQuantity(line.slug, 0)}
                    className="min-h-10 text-sm font-semibold text-clay-800 underline"
                  >
                    Remove<span className="sr-only"> {product?.name}</span>
                  </button>
                </div>
              </div>
              {product && (
                <p className="font-semibold text-clay-700">
                  {formatNaira(product.price * line.quantity)}
                </p>
              )}
            </li>
          );
        })}
      </ul>

      <aside className="self-start rounded-[2rem] bg-espresso-900 p-8 text-ivory shadow-soft">
        <h2 className="font-display text-3xl font-semibold">Order summary</h2>
        <p className="mt-5 flex justify-between border-t border-white/15 py-3">
          <span>Subtotal</span>
          <span>{formatNaira(subtotal)}</span>
        </p>
        <p className="text-sm text-ivory/70">
          Pickup is free. Delivery within {shopRules.deliveryArea} is{" "}
          {formatNaira(shopRules.deliveryFee)}, added at checkout.
        </p>
        <ButtonLink
          href="/checkout"
          variant="light"
          aria-disabled={blocked}
          className={`mt-6 w-full ${blocked ? "pointer-events-none opacity-50" : ""}`}
        >
          Checkout
        </ButtonLink>
      </aside>
    </div>
  );
}
