import { LogoMark } from "@/components/brand/LogoMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { bookingHref } from "@/config/navigation";
import { Botanical } from "./Botanical";
import { HeroShowcase } from "./HeroShowcase";

/** One headline line that slides up from behind a mask. */
function Line({ delay, children }: { delay: number; children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span className="line-in block" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

const highlights = ["Private treatment rooms", "Skin analysis", "Tailored plans"];

export function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden text-ivory">
      <Botanical className="absolute -bottom-10 -left-16 h-[85%] text-clay-500/15 lg:text-clay-500/35" />
      <Botanical className="absolute -top-24 -right-24 hidden h-[70%] rotate-180 text-clay-500/25 lg:block" />

      <Container className="relative grid items-center gap-16 py-16 lg:grid-cols-[1.15fr_1fr] lg:py-20">
        <div className="text-center lg:text-left">
          <p
            className="fade-up inline-flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-champagne uppercase"
            style={{ animationDelay: "100ms" }}
          >
            <LogoMark className="h-4 w-auto" />
            Spa • Skin Clinic • Wellness
          </p>

          <h1 className="mt-7 text-[3.25rem] leading-[0.98] font-medium sm:text-7xl xl:text-[5.75rem]">
            <Line delay={200}>Reveal the glow</Line>
            <Line delay={350}>
              that is <em className="shimmer">already</em>
            </Line>
            <Line delay={500}>
              <em className="shimmer">yours.</em>
            </Line>
          </h1>

          <p
            className="fade-up mx-auto mt-7 max-w-lg text-base leading-8 text-blush/80 lg:mx-0"
            style={{ animationDelay: "750ms" }}
          >
            Restorative massage, expert facials, body contouring and smile
            brightening, delivered with patient hands in a calm and private
            setting.
          </p>

          <div
            className="fade-up mt-10 flex flex-wrap justify-center gap-4 lg:justify-start"
            style={{ animationDelay: "900ms" }}
          >
            <ButtonLink href={bookingHref} variant="light">
              Book an appointment
            </ButtonLink>
            <ButtonLink
              href="/services"
              className="border border-champagne/50 bg-transparent hover:bg-ivory/10"
            >
              Explore treatments
            </ButtonLink>
          </div>

          <ul
            className="fade-up mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-ivory/10 pt-7 text-sm text-blush/70 lg:justify-start"
            style={{ animationDelay: "1050ms" }}
          >
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-champagne">
                  ✦
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroShowcase />
      </Container>
    </section>
  );
}
