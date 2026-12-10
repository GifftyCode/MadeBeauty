import { cacheLife } from "next/cache";

/** Cached so the footer can stay prerendered. */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
