import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { faqs } from "@/config/faqs";

export function Faqs() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <Container>
        <Reveal className="text-center">
          <ScriptHeading lead="Good to" accent="Know" />
          <p className="mx-auto mt-5 max-w-xl leading-8 text-balance text-muted">
            Answers to the questions we hear most.
          </p>
        </Reveal>

        <Reveal className="mx-auto mt-12 max-w-3xl space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              name="faq"
              className="group rounded-3xl bg-white px-6 sm:px-8"
            >
              <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-xl font-semibold text-espresso-900 [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-blush font-sans text-clay-800 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 leading-8 text-muted">{faq.answer}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
