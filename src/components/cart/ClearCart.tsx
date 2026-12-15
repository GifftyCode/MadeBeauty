"use client";

import { useEffect } from "react";
import { clearCart } from "@/lib/cart";

/** Shown on the order confirmation: the order is placed, so the cart is emptied. */
export function ClearCart() {
  useEffect(() => clearCart(), []);
  return null;
}
