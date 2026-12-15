import type { Metadata } from "next";
import { ServiceDirectory } from "@/components/services/ServiceDirectory";
import { PageHero } from "@/components/ui/PageHero";
import { getCatalogue } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Services & Treatments",
  description:
    "Explore massage, facials, body contouring, skin correction, teeth whitening and wellness treatments at MadeBeauty Spa & Skin Clinic.",
};

export default async function ServicesPage() {
  const catalogue = await getCatalogue();
  return (
    <>
      <PageHero
        crumb="Services"
        lead="Our"
        accent="Treatments"
        text="Find what you need for skin, body and smile. Not sure where to start? Book a consultation and we will guide you."
        image="/images/hero/facial.jpg"
        alt="Guest receiving a facial"
      />
      <ServiceDirectory catalogue={catalogue} />
    </>
  );
}
