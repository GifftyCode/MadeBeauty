import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { Container } from "@/components/ui/Container";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = { title: "Your Cart", robots: { index: false } };

export default async function CartPage() {
  const products = await getProducts();
  return (
    <section className="min-h-[60vh] bg-cream py-12 lg:py-20">
      <Container className="max-w-5xl">
        <h1 className="mb-8 font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
          Your cart
        </h1>
        <CartView products={products} />
      </Container>
    </section>
  );
}
