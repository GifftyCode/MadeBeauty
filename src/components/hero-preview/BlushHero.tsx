import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/brand/LogoMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { bookingHref } from "@/config/navigation";

function Flower({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      aria-hidden="true"
      className={`sway pointer-events-none absolute ${className}`}
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path
          key={angle}
          d="M100 100C78 78 80 34 100 8c20 26 22 70 0 92Z"
          transform={`rotate(${angle} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="10" />
    </svg>
  );
}

/** Option 1: soft blush studio, closest to the Figma sample. */
export function BlushHero() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(110deg,#f7e9e0,#f1dccf)]">
      <Flower className="-top-10 -left-20 size-80 text-clay-500/45" />
      <Flower className="bottom-6 left-24 size-44 text-clay-500/35" />

      <Container className="grid lg:min-h-[max(36rem,calc(100svh-9rem))] lg:grid-cols-2">
        <div className="fade-up relative self-center py-10 lg:py-16">
          <p className="flex items-center gap-2 font-medium text-clay-700">
            <LogoMark className="h-5 w-auto" />
            Spa & skin clinic
          </p>
          <h1 className="mt-5 font-sans text-5xl leading-[1.08] font-semibold tracking-tight sm:text-6xl xl:text-7xl">
            Glowing <span className="text-clay-700">skin,</span>
            <br />
            calmer <span className="text-clay-700">mind.</span>
          </h1>
          <p className="mt-6 max-w-md leading-8 text-espresso-700">
            Soothing therapies and expert skin care in a quiet space, planned
            around you.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/services">Explore services</ButtonLink>
            <ButtonLink href={bookingHref} variant="outline">
              Book now
            </ButtonLink>
          </div>
        </div>

        {/* Multiply blends the white studio backdrop into the blush. */}
        <div className="relative h-[24rem] lg:h-auto">
          <Image
            src="/images/preview/studio.jpg"
            alt="Woman with radiant skin and a champagne head wrap resting on her folded hands"
            fill
            sizes="(min-width: 64rem) 50vw, 100vw"
            loading="eager"
            className="settle object-contain object-bottom mix-blend-multiply brightness-[1.07] [mask-image:radial-gradient(ellipse_54%_95%_at_50%_45%,black_72%,transparent_100%)]"
          />
        </div>
      </Container>

      <Link
        href="/services#spa-relaxation"
        className="group absolute right-8 bottom-8 hidden w-60 border-4 border-ivory bg-ivory shadow-soft xl:block"
      >
        <span className="relative block h-28 overflow-hidden">
          <Image
            src="/images/hero/hot-stone.jpg"
            alt=""
            fill
            sizes="15rem"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </span>
        <span className="flex items-center justify-between px-2 pt-2 pb-1 text-sm font-medium">
          Hot stone therapy
          <span aria-hidden="true">→</span>
        </span>
      </Link>
    </section>
  );
}
