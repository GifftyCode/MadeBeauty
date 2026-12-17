import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { sampleReviews } from "@/config/proof";
import { siteConfig } from "@/config/site";
import { getPublicReviews } from "@/lib/reviews";
import { Leaves } from "./HeroDecor";

export async function Testimonials() {
  const reviews = await getPublicReviews();
  const samples = reviews.length === 0;
  // Sample reviews are for showing the client the layout. They never go live.
  if (samples && siteConfig.live) return null;

  const cards = samples
    ? sampleReviews.map((review) => ({
        key: review.treatment,
        quote: review.quote,
        rating: null,
        name: null,
        detail: review.treatment,
      }))
    : reviews.map((review) => ({
        key: review.id,
        quote: review.text,
        rating: review.rating,
        name: review.name,
        detail: review.treatment,
      }));

  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <Leaves className="absolute top-12 left-6 hidden h-48 -rotate-12 text-clay-500/40 md:block" />

      <Container className="relative">
        <Reveal className="text-center">
          <ScriptHeading lead="Kind" accent="Words" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            {samples
              ? "These are sample reviews showing the layout. Real words from our guests will take their place."
              : "In the words of guests who have spent some time with us."}
          </p>
        </Reveal>

        <ul className="mt-14 flex flex-wrap justify-center gap-6">
          {cards.map((card, index) => (
            <li key={card.key} className="w-full lg:w-[calc((100%-3rem)/3)]">
              <Reveal delay={(index % 3) * 120} className="h-full">
                <figure className="flex h-full flex-col rounded-[2rem] bg-white p-8 text-center shadow-soft">
                  <span
                    aria-hidden="true"
                    className="font-display text-7xl leading-none text-clay-500"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="grow font-display text-xl leading-8 break-words text-espresso-900">
                    {card.quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    {card.rating ? (
                      <>
                        <span role="img" aria-label={`${card.rating} out of 5 stars`} className="block text-lg tracking-[0.2em] text-clay-500">
                          {"★".repeat(card.rating)}
                          <span className="text-clay-300">{"★".repeat(5 - card.rating)}</span>
                        </span>
                        <span className="mt-2 block text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
                          {card.name}
                        </span>
                      </>
                    ) : (
                      <span className="inline-block bg-blush px-3 py-1 text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
                        Sample review
                      </span>
                    )}
                    {card.detail && (
                      <span className="mt-2 block text-sm text-muted">{card.detail}</span>
                    )}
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
