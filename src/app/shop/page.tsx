import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";
import { getProducts } from "@/lib/products";
import { CartBar } from "@/components/cart/CartBar";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Shop Skincare & Body Care",
  description:
    "Browse skincare and body care from MadeBeauty Spa & Skin Clinic and order online for pickup or delivery.",
};

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <>
      <PageHero
        crumb="Shop"
        lead="Our"
        accent="Shop"
        text="Skin and body essentials to keep your glow going at home. Add what you like to your cart and order online, for pickup at the spa or delivery."
        image="/images/hero/body-oils.jpg"
        alt="Amber bottles of body oil on woven fabric"
      />
      <Catalogue products={products} />
      <CartBar />
    </>
  );
}
