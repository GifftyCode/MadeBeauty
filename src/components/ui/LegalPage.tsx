import type { LegalDocument } from "@/config/legal";
import { Container } from "./Container";
import { ScriptHeading } from "./ScriptHeading";

export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <>
      <section className="bg-cream py-14 text-center lg:py-20">
        <Container>
          <ScriptHeading as="h1" lead={document.lead} accent={document.accent} />
          <p className="mt-5 text-lg text-espresso-700">{document.intro}</p>
        </Container>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <Container className="max-w-3xl">
          {document.sections.map((section) => (
            <div key={section.heading} className="mb-10">
              <h2 className="text-3xl font-semibold text-espresso-900">
                {section.heading}
              </h2>
              {section.text.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-8 text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
