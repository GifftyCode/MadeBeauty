import { TreatmentHero } from "@/components/hero-preview/TreatmentHero";
import { Marquee } from "@/components/motion/Marquee";
import { signatureServices } from "@/config/services";

export default function Page() {
  return (
    <>
      <TreatmentHero />
      <Marquee items={signatureServices} label="Signature services" />
    </>
  );
}
