import type { Metadata } from "next";
import { Catalogue } from "@/components/shop/Catalogue";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Shop Skincare & Body Care",
  description:
    "Browse skincare and body care from MadeBeauty Spa & Skin Clinic and order on WhatsApp.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        crumb="Shop"
        lead="Our"
        accent="Shop"
        text="Skin and body essentials to keep your glow going at home. Order on WhatsApp while online checkout is on the way."
        image="/images/hero/body-oils.jpg"
        alt="Amber bottles of body oil on woven fabric"
      />
      <Catalogue />
    </>
  );
}
