import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { bookingHref } from "@/config/navigation";
import { siteConfig } from "@/config/site";

/** One headline line that rises from behind a mask. */
function Line({ delay, children }: { delay: number; children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <span className="line-in block" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

function Delayed({
  delay,
  className,
  children,
}: {
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`fade-up ${className ?? ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Hero() {
  const [phone] = siteConfig.phones;

  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden bg-espresso-950 text-ivory xl:min-h-[max(40rem,calc(100svh-8.5rem))]">
      {/* Portrait: above the text on phones, right-weighted on desktop */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[54svh] overflow-hidden lg:inset-y-0 lg:left-[30%] lg:h-auto">
        <div className="hero-parallax absolute inset-0">
          <Image
            src="/images/hero/radiance.jpg"
            alt="Portrait of a woman with luminous deep brown skin against a warm bronze backdrop"
            fill
            sizes="(min-width: 64rem) 75vw, 190vw"
            loading="eager"
            fetchPriority="high"
            className="slow-zoom object-cover object-[50%_20%]"
          />
        </div>
        <div className="hero-scrim absolute inset-0" />
      </div>

      <Container className="flex flex-1 flex-col justify-end pt-[38svh] pb-14 lg:justify-center lg:py-12">
        <div className="max-w-2xl">
          <Delayed delay={200}>
            <p className="flex items-center gap-4 text-[0.65rem] font-medium tracking-[0.22em] text-champagne uppercase sm:text-[0.7rem] sm:tracking-[0.42em]">
              <span aria-hidden="true" className="rule-in h-px w-8 shrink-0 bg-champagne sm:w-14" />
              {siteConfig.tagline}
            </p>
          </Delayed>

          <h1 className="mt-6 text-[clamp(3.25rem,min(11vw,13svh),7.5rem)] leading-[0.92] font-medium tracking-[-0.015em]">
            <Line delay={350}>The art of</Line>
            <Line delay={500}>
              <em className="font-medium text-champagne">quiet</em> radiance.
            </Line>
          </h1>

          <Delayed delay={850}>
            <p className="mt-6 max-w-md text-base leading-8 font-light text-blush/85">
              Considered skin therapy and restorative spa rituals, performed
              slowly and privately, for results that look like you at your very
              best.
            </p>
          </Delayed>

          <Delayed delay={1050} className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-5">
            <ButtonLink href={bookingHref} variant="light" className="min-h-14 px-9">
              Reserve your visit
            </ButtonLink>
            <Link
              href="/services"
              className="link-underline pb-2 text-xs font-semibold tracking-[0.24em] uppercase"
            >
              Discover treatments
            </Link>
          </Delayed>
        </div>
      </Container>

      <Delayed delay={1300} className="hidden border-t border-ivory/15 md:block">
        <Container className="flex items-center justify-between py-6">
          <dl className="flex divide-x divide-ivory/15 [&>div]:px-10 [&>div:first-child]:pl-0">
            {[
              { term: "Opening hours", detail: siteConfig.hours },
              {
                term: "Reservations",
                detail: (
                  <a href={phone.href} className="hover:text-champagne">
                    {phone.label}
                  </a>
                ),
              },
              { term: "Find us", detail: siteConfig.address },
            ].map(({ term, detail }) => (
              <div key={term}>
                <dt className="text-[0.65rem] tracking-[0.3em] text-champagne/80 uppercase">
                  {term}
                </dt>
                <dd className="mt-2 font-display text-xl">{detail}</dd>
              </div>
            ))}
          </dl>
          <p
            aria-hidden="true"
            className="hidden items-center gap-4 text-[0.65rem] tracking-[0.35em] uppercase lg:flex"
          >
            Scroll
            <span className="scroll-cue block h-10 w-px bg-champagne" />
          </p>
        </Container>
      </Delayed>
    </section>
  );
}
