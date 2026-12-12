import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { bookingHref } from "@/config/navigation";
import { currentOffer } from "@/config/offers";
import { Leaves } from "./HeroDecor";

export function OfferBanner() {
  return (
    <section
      aria-labelledby="offer-title"
      className="relative overflow-hidden bg-clay-700 py-20 text-center text-ivory"
    >
      <Leaves className="absolute top-8 left-8 hidden h-56 -rotate-[18deg] text-champagne/50 md:block" />
      <Leaves className="absolute right-8 bottom-8 hidden h-56 rotate-[162deg] text-champagne/50 md:block" />

      <Container className="relative">
        <Reveal>
          <h2 id="offer-title" className="font-script text-4xl sm:text-5xl">
            {currentOffer.lead}{" "}
            <span className="inline-block bg-ivory px-4 pb-1 text-clay-800">
              {currentOffer.accent}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance">
            {currentOffer.text}
          </p>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {currentOffer.discounts.map((discount) => (
              <li
                key={discount.label}
                className="grid size-40 place-content-center rounded-full border border-champagne/60 px-4 sm:size-48"
              >
                <span className="font-display text-5xl font-semibold sm:text-6xl">
                  {discount.percent}%
                </span>
                <span className="mt-1 text-sm text-balance">
                  {discount.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ButtonLink href={bookingHref} variant="light">
              Book a treatment
            </ButtonLink>
            <ButtonLink href="/shop" variant="dark">
              Shop products
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
