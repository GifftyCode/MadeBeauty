import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { Leaves } from "./HeroDecor";
import { NewsletterForm } from "./NewsletterForm";

export function Newsletter() {
  return (
    <section className="relative overflow-hidden bg-blush py-20 text-center">
      <Leaves className="absolute top-6 left-10 hidden h-48 -rotate-[18deg] text-clay-500/50 md:block" />
      <Leaves className="absolute right-10 bottom-6 hidden h-48 rotate-[162deg] text-clay-500/50 md:block" />

      <Container className="relative">
        <Reveal>
          <ScriptHeading lead="Stay in the" accent="Glow" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-espresso-700">
            Skin tips, new treatments and offers, sent now and then.
          </p>
          <NewsletterForm />
        </Reveal>
      </Container>
    </section>
  );
}
