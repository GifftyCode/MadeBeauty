import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { bookingHref } from "@/config/navigation";

export function Hero() {
  return (
    <section className="bg-ivory">
      <Container className="relative z-10 grid gap-8 pt-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-20 lg:pt-12">
        <h1 className="fade-up text-[clamp(3rem,6.4vw,5.75rem)] leading-[1.02] font-medium text-espresso-900">
          Feel at home in your own skin.
        </h1>

        <div className="fade-up lg:pb-2" style={{ animationDelay: "200ms" }}>
          <p className="max-w-md text-lg leading-8 text-muted">
            Facials, massage, body treatments and teeth whitening, with people
            who take the time to understand what you need.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href={bookingHref} variant="dark">
              Book a visit
            </ButtonLink>
            <Link
              href="/services"
              className="link-underline pb-1 text-sm font-medium text-espresso-900"
            >
              See our treatments
            </Link>
          </div>
        </div>
      </Container>

      {/* The photo's pale wall melts into the page above it. */}
      <div className="relative -mt-14 h-[clamp(18rem,44svh,40rem)] overflow-hidden lg:-mt-16 lg:h-[clamp(22rem,56svh,40rem)]">
        <Image
          src="/images/hero/natural.jpg"
          alt="Woman with a warm smile relaxing in a bright, sunlit bathroom"
          fill
          sizes="(min-width: 64rem) 100vw, 220vw"
          loading="eager"
          fetchPriority="high"
          className="settle object-cover object-[50%_100%]"
        />
        <div className="absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-ivory to-transparent" />
      </div>
    </section>
  );
}
