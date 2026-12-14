import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { HygieneIcon } from "@/components/ui/Icons";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { careValues, safetyStandards } from "@/config/about";

export function CareAndSafety() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <Container className="grid gap-16 lg:grid-cols-2">
        <Reveal>
          <ScriptHeading lead="How We" accent="Care" />
          <ol className="mt-8 divide-y divide-line">
            {careValues.map((value, index) => (
              <li key={value.title} className="flex gap-6 py-5">
                <span
                  aria-hidden="true"
                  className="font-display text-2xl text-clay-700 italic"
                >
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold text-espresso-900">
                    {value.title}
                  </h3>
                  <p className="mt-1 leading-7 text-muted">{value.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal
          delay={150}
          className="self-start rounded-[2rem] bg-espresso-900 p-8 text-ivory shadow-soft sm:p-10"
        >
          <h2 className="font-display text-4xl font-semibold">
            Hygiene &amp; safety
          </h2>
          <p className="mt-3 leading-7 text-ivory/75">
            The standards we set for every visit.
          </p>
          <ul className="mt-6">
            {safetyStandards.map((standard) => (
              <li
                key={standard}
                className="flex gap-4 border-t border-white/15 py-4"
              >
                <HygieneIcon className="mt-0.5 shrink-0 text-champagne" />
                {standard}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
