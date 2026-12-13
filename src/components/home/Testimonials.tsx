import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { sampleReviews } from "@/config/proof";
import { Leaves } from "./HeroDecor";

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <Leaves className="absolute top-12 left-6 hidden h-48 -rotate-12 text-clay-500/40 md:block" />

      <Container className="relative">
        <Reveal className="text-center">
          <ScriptHeading lead="Kind" accent="Words" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            These are sample reviews showing the layout. Real words from our
            guests will take their place.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {sampleReviews.map((review, index) => (
            <li key={review.treatment}>
              <Reveal delay={index * 120} className="h-full">
                <figure className="flex h-full flex-col rounded-[2rem] bg-white p-8 text-center shadow-soft">
                  <span
                    aria-hidden="true"
                    className="font-display text-7xl leading-none text-clay-500"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="grow font-display text-xl leading-8 text-espresso-900">
                    {review.quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    <span className="inline-block bg-blush px-3 py-1 text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
                      Sample review
                    </span>
                    <span className="mt-2 block text-sm text-muted">
                      {review.treatment}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
