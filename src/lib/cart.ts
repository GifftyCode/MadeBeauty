"use client";

import { useSyncExternalStore } from "react";

export type CartLine = { slug: string; quantity: number };

const KEY = "mb-cart";
const listeners = new Set<() => void>();
let snapshot: { raw: string; lines: CartLine[] } = { raw: "[]", lines: [] };

function read() {
  const raw = localStorage.getItem(KEY) ?? "[]";
  if (raw !== snapshot.raw) {
    let lines: CartLine[] = [];
    try {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        lines = parsed.filter(
          (line): line is CartLine =>
            typeof line?.slug === "string" &&
            Number.isInteger(line?.quantity) &&
            line.quantity > 0,
        );
      }
    } catch {
      // A damaged cart is treated as empty.
    }
    snapshot = { raw, lines };
  }
  return snapshot.lines;
}

function write(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines));
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
};

const empty: CartLine[] = [];

/** The cart lives in this browser. It is empty on the server render. */
export function useCart() {
  return useSyncExternalStore(subscribe, read, () => empty);
}

export function addToCart(slug: string, quantity: number, max: number) {
  const lines = read();
  const existing = lines.find((line) => line.slug === slug);
  write(
    existing
      ? lines.map((line) =>
          line.slug === slug
            ? { ...line, quantity: Math.min(line.quantity + quantity, max) }
            : line,
        )
      : [...lines, { slug, quantity: Math.min(quantity, max) }],
  );
}

export function setQuantity(slug: string, quantity: number) {
  write(
    quantity <= 0
      ? read().filter((line) => line.slug !== slug)
      : read().map((line) => (line.slug === slug ? { ...line, quantity } : line)),
  );
}

export const clearCart = () => write([]);

export const countItems = (lines: CartLine[]) =>
  lines.reduce((sum, line) => sum + line.quantity, 0);

/** False on the server and during the first render, true once the cart is readable. */
export const useCartReady = () =>
  useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
