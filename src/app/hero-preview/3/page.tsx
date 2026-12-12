import { GalleryHero } from "@/components/hero-preview/GalleryHero";
import { Marquee } from "@/components/motion/Marquee";
import { signatureServices } from "@/config/services";

export default function Page() {
  return (
    <>
      <GalleryHero />
      <Marquee items={signatureServices} label="Signature services" />
    </>
  );
}
