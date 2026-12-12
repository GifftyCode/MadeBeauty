import { Hero } from "@/components/home/Hero";
import { QuickActions } from "@/components/home/QuickActions";
import { Marquee } from "@/components/motion/Marquee";
import { signatureServices } from "@/config/services";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={signatureServices} label="Signature services" />
      <QuickActions />
    </>
  );
}
