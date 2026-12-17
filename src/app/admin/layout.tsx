import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav aria-label="Admin" className="border-b border-line bg-white">
        <Container className="flex flex-wrap gap-x-6 gap-y-2 py-3 text-sm font-semibold text-espresso-900">
          <Link href="/admin" className="hover:text-clay-700">
            Overview
          </Link>
          <Link href="/admin/bookings" className="hover:text-clay-700">
            Bookings
          </Link>
          <Link href="/admin/orders" className="hover:text-clay-700">
            Orders
          </Link>
          <Link href="/admin/products" className="hover:text-clay-700">
            Products
          </Link>
          <Link href="/admin/blog" className="hover:text-clay-700">
            Blog
          </Link>
          <Link href="/admin/reviews" className="hover:text-clay-700">
            Reviews
          </Link>
          <Link href="/admin/gallery" className="hover:text-clay-700">
            Before &amp; after
          </Link>
          <Link href="/admin/subscribers" className="hover:text-clay-700">
            Subscribers
          </Link>
          <Link href="/admin/closures" className="hover:text-clay-700">
            Closures
          </Link>
          <Link href="/admin/privacy" className="hover:text-clay-700">
            Privacy log
          </Link>
          <Link href="/admin/treatments" className="hover:text-clay-700">
            Treatments
          </Link>
        </Container>
      </nav>
      <section className="min-h-[60vh] bg-cream py-12 lg:py-16">
        <Container className="max-w-5xl">{children}</Container>
      </section>
    </>
  );
}
