import { About } from "@/components/home/About";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { Hero } from "@/components/home/Hero";
import { PopularTreatments } from "@/components/home/PopularTreatments";
import { QuickActions } from "@/components/home/QuickActions";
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
      <About />
      <WhyChooseUs />
    </>
  );
}
