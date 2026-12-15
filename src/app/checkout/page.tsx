import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/cart/CheckoutForm";
import { Container } from "@/components/ui/Container";
import { getProducts } from "@/lib/products";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <section className="min-h-[60vh] bg-cream py-12 lg:py-20">
      <Container className="max-w-5xl">
        <h1 className="mb-8 font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
          Checkout
        </h1>
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
          <Checkout />
        </Suspense>
      </Container>
    </section>
  );
}

async function Checkout() {
  const [products, user] = await Promise.all([getProducts(), getCurrentUser()]);
  return (
    <CheckoutForm
      products={products}
      user={user && { name: user.name, email: user.email, phone: user.phone }}
    />
  );
}
