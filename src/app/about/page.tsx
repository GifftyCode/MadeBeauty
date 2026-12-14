import type { Metadata } from "next";
import { CareAndSafety } from "@/components/about/CareAndSafety";
import { Spaces } from "@/components/about/Spaces";
import { Story } from "@/components/about/Story";
import { Team } from "@/components/about/Team";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet MadeBeauty Spa & Skin Clinic: our story, our team, our treatment rooms and the hygiene and care standards behind every visit.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        lead="About"
        accent="MadeBeauty"
        text="A spa and skin clinic where you are listened to, looked after and never rushed."
        image="/images/about/welcome.jpg"
        alt="Rolled towel, care lotion, candle and pink tulips"
      />
      <Story />
      <CareAndSafety />
      <Team />
      <Spaces />
    </>
  );
}
