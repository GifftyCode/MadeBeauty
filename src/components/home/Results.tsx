import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { results } from "@/config/proof";
import { CompareSlider } from "./CompareSlider";

export function Results() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <Reveal className="text-center">
          <ScriptHeading lead="Before &" accent="After" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            Drag the handle to compare. We only share a guest&rsquo;s photos with
            their written permission, and results differ from person to person.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((result, index) => (
            <li key={result.treatment}>
              <Reveal delay={index * 120}>
                <CompareSlider {...result} />
                <h3 className="mt-5 text-center text-2xl font-semibold text-espresso-900">
                  {result.treatment}
                </h3>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
