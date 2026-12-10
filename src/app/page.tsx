import { Hero } from "@/components/home/Hero";
import { QuickActions } from "@/components/home/QuickActions";
import { Marquee } from "@/components/motion/Marquee";

const signatureServices = [
  "Relaxation massage",
  "Acne treatment",
  "Facials",
  "Fat reduction",
  "Stretch mark removal",
  "Teeth whitening",
  "IV drips",
  "Skin analysis",
  "Derma fillers",
];

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={signatureServices} label="Signature services" />
      <QuickActions />
    </>
  );
}
