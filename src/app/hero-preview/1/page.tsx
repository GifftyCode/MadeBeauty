import { BlushHero } from "@/components/hero-preview/BlushHero";
import { Marquee } from "@/components/motion/Marquee";
import { signatureServices } from "@/config/services";

export default function Page() {
  return (
    <>
      <BlushHero />
      <Marquee items={signatureServices} label="Signature services" />
    </>
  );
}
