import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { bookingHref } from "@/config/navigation";
import { popularTreatments } from "@/config/services";
import { Leaves } from "./HeroDecor";

const naira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  currencyDisplay: "narrowSymbol",
  maximumFractionDigits: 0,
});

export function PopularTreatments() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-28">
      <Leaves className="absolute top-12 right-6 hidden h-48 rotate-12 text-clay-500/40 md:block" />

      <Container className="relative">
        <Reveal className="text-center">
          <ScriptHeading lead="Popular" accent="Treatments" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            What our guests ask for most. Prices are a guide, and we confirm
            yours before any treatment begins.
          </p>
        </Reveal>

        <Reveal className="mt-12 rounded-[2rem] bg-white px-6 py-4 shadow-soft sm:px-10">
          <ul className="grid gap-x-16 lg:grid-cols-2">
            {popularTreatments.map((treatment) => (
              <li key={treatment.name} className="border-b border-line last:border-0 lg:[&:nth-last-child(2)]:border-0">
                <Link
                  href={bookingHref}
                  className="group flex min-h-24 items-center justify-between gap-4 py-4"
                >
                  <span>
                    <span className="block font-display text-xl font-semibold text-espresso-900 transition-colors group-hover:text-clay-700">
                      {treatment.name}
                    </span>
                    <span className="text-xs text-muted">
                      {treatment.minutes} mins
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-semibold text-clay-700">
                      {naira.format(treatment.price)}
                    </span>
                    <span className="text-xs tracking-[0.14em] text-muted uppercase">
                      Book{" "}
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-10 text-center">
          <ButtonLink href="/services">View all treatments</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
