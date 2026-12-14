import Image from "next/image";
import Link from "next/link";
import { BrushStrokes, Leaves } from "@/components/home/HeroDecor";
import { Container } from "./Container";
import { ScriptHeading } from "./ScriptHeading";

/** Organic photo outline, a sibling of the one in the homepage hero. */
const shape =
  "M.06.34C.08.08.27.02.45.09S.7.12.85.07 1 .2.96.42.93.62.97.8.86.99.66.93.4.9.24.96.02.9.05.7.04.53.06.34Z";

type PageHeroProps = {
  crumb: string;
  /** A level between Home and this page. */
  parent?: { label: string; href: string };
  lead: string;
  accent: string;
  text: string;
  image: string;
  alt: string;
  /** Set to "h2" when the page has its own main heading below. */
  as?: "h1" | "h2";
};

/** Banner for inner pages. */
export function PageHero({
  crumb,
  parent,
  lead,
  accent,
  text,
  image,
  alt,
  as = "h1",
}: PageHeroProps) {
  return (
    <section className="overflow-hidden bg-cream py-12 lg:py-16">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div className="slide-in text-center lg:text-left">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-clay-700">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            {parent && (
              <>
                <Link href={parent.href} className="hover:text-clay-700">
                  {parent.label}
                </Link>
                <span aria-hidden="true" className="mx-2">
                  /
                </span>
              </>
            )}
            <span aria-current="page">{crumb}</span>
          </nav>
          <ScriptHeading as={as} lead={lead} accent={accent} className="mt-5" />
          <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-espresso-700 lg:mx-0">
            {text}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <svg aria-hidden="true" className="absolute size-0">
            <clipPath id="page-blob" clipPathUnits="objectBoundingBox">
              <path d={shape} />
            </clipPath>
          </svg>
          <div className="relative aspect-[5/4]">
            <div className="float absolute inset-0">
              <BrushStrokes />
            </div>
            <Leaves className="absolute -top-4 -left-3 h-36 -rotate-12 text-clay-500/60" />
            <div className="blob-in absolute inset-[4%] [clip-path:url(#page-blob)]">
              <Image
                src={image}
                alt={alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 64rem) 36rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
