import Image from "next/image";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { stats } from "@/config/about";
import { BrushStrokes, Leaves } from "./HeroDecor";

/** Organic photo outline, a sibling of the one in the hero. */
const shape =
  "M.06.34C.08.08.27.02.45.09S.7.12.85.07 1 .2.96.42.93.62.97.8.86.99.66.93.4.9.24.96.02.9.05.7.04.53.06.34Z";

export function About() {
  return (
    <section className="overflow-hidden bg-white py-20 lg:py-28">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-2xl pb-16">
          <svg aria-hidden="true" className="absolute size-0">
            <clipPath id="about-blob" clipPathUnits="objectBoundingBox">
              <path d={shape} />
            </clipPath>
          </svg>
          <div className="relative aspect-[5/4]">
            <div className="float absolute inset-0">
              <BrushStrokes />
            </div>
            <div className="absolute inset-[4%] [clip-path:url(#about-blob)]">
              <Image
                src="/images/about/face-mask.jpg"
                alt="Therapist brushing a face mask onto a relaxed client"
                fill
                sizes="(min-width: 64rem) 32rem, 100vw"
                className="object-cover"
              />
            </div>
            <Leaves className="absolute -top-4 -left-2 h-36 -rotate-12 text-clay-500/60" />
          </div>
          <div className="float absolute right-0 bottom-0 size-40 overflow-hidden rounded-full border-8 border-white shadow-soft sm:-right-6 sm:size-48">
            <Image
              src="/images/hero/hot-stone.jpg"
              alt="Warm stones being placed along a guest's back"
              fill
              sizes="12rem"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <ScriptHeading lead="About" accent="Our Spa" />
          <p className="mt-6 text-lg leading-8 text-espresso-700">
            MadeBeauty is a spa and skin clinic for people who want to be
            looked after properly, not hurried through.
          </p>
          <p className="mt-4 leading-8 text-muted">
            From relaxation massage and facials to body treatments and teeth
            whitening, we listen first, then suggest what suits your skin, your
            body and your budget. You leave knowing how to look after the
            results at home.
          </p>

          <dl className="mt-10 grid grid-cols-3 divide-x divide-line border-y border-line py-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse px-2">
                <dt className="mt-1 text-xs text-muted sm:text-sm">
                  {stat.label}
                </dt>
                <dd className="font-display text-3xl font-semibold text-clay-700 tabular-nums sm:text-4xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dd>
              </div>
            ))}
          </dl>

          <ButtonLink href="/about" className="mt-10">
            More about us
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
