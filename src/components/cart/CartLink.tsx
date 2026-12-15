"use client";

import Link from "next/link";
import { countItems, useCart } from "@/lib/cart";

/** "Cart" with a count once something has been added. */
export function CartLink({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  const count = countItems(useCart());
  return (
    <Link href="/cart" onClick={onClick} className={className}>
      Cart{count > 0 && <span className="ml-1">({count})</span>}
      {count > 0 && <span className="sr-only"> items</span>}
    </Link>
  );
}
