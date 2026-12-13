import { About } from "@/components/home/About";
import { Faqs } from "@/components/home/Faqs";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { Hero } from "@/components/home/Hero";
import { Membership } from "@/components/home/Membership";
import { Newsletter } from "@/components/home/Newsletter";
import { OfferBanner } from "@/components/home/OfferBanner";
import { PopularTreatments } from "@/components/home/PopularTreatments";
import { QuickActions } from "@/components/home/QuickActions";
import { Results } from "@/components/home/Results";
import { Testimonials } from "@/components/home/Testimonials";
import { VisitUs } from "@/components/home/VisitUs";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Marquee } from "@/components/motion/Marquee";
import { signatureServices } from "@/config/services";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={signatureServices} label="Signature services" />
      <QuickActions />
      <FeaturedServices />
      <PopularTreatments />
      <FeaturedProducts />
      <OfferBanner />
      <About />
      <WhyChooseUs />
      <Results />
      <Testimonials />
      <Membership />
      <Faqs />
      <Newsletter />
      <VisitUs />
    </>
  );
}
