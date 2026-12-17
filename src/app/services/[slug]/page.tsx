import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { faqs } from "@/config/faqs";
import { serviceCategories } from "@/config/services";
import { siteConfig } from "@/config/site";
import { categoryGuides, detailFor } from "@/config/treatment-details";
import { bookTreatmentHref, treatmentHref } from "@/config/treatments";
import { findTreatment, getTreatmentSlugs } from "@/lib/catalogue";
import { formatNaira } from "@/lib/money";

// Every treatment page is built in advance, so navigation can simply wait for it
// without a placeholder. This also keeps a true 404 for unknown addresses.
export const instant = false;

export async function generateStaticParams() {
  return (await getTreatmentSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const found = await findTreatment((await params).slug);
  if (!found) return { title: "Treatment not found" };
  return {
    title: found.treatment.name,
    description: `${found.treatment.summary} Duration, suitability, preparation and aftercare at ${siteConfig.name}.`,
  };
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="text-3xl font-semibold text-espresso-900">{title}</h2>
      <ul className="mt-4">
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 border-t border-line py-3 leading-7 text-espresso-700"
          >
            <span
              aria-hidden="true"
              className="mt-3 size-1.5 shrink-0 rounded-full bg-clay-500"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function TreatmentPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const found = await findTreatment(slug);
  if (!found) notFound();

  const { treatment, category } = found;
  const detail = detailFor(treatment.slug);
  const guide = categoryGuides[category.id];
  const info = serviceCategories.find((item) => item.id === category.id);
  if (!guide || !info) notFound();

  const enquiry = `${siteConfig.whatsapp}?text=${encodeURIComponent(
    `Hello, I have a question about ${treatment.name}.`,
  )}`;
  const related = category.treatments
    .filter((item) => item.slug !== treatment.slug)
    .slice(0, 3);
  const facts = [
    { label: "Duration", value: `About ${treatment.minutes} minutes` },
    { label: "Sessions", value: detail.sessions },
    { label: "Downtime", value: detail.downtime },
    { label: "Practitioner", value: "Details to be confirmed" },
  ];

  return (
    <>
      <PageHero
        crumb={treatment.name}
        parent={{ label: "Services", href: "/services" }}
        lead=""
        accent={treatment.name}
        text={treatment.summary}
        image={treatment.image || info.image}
        alt={treatment.image ? treatment.alt || treatment.name : info.alt}
      />

      <section className="bg-white py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-14">
            <Reveal>
              <p className="text-xs tracking-[0.18em] text-clay-700 uppercase">
                <Link href={`/services#${category.id}`}>{info.title}</Link>
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-espresso-900">
                Who it suits
              </h2>
              <p className="mt-3 text-lg leading-8 text-espresso-700">
                {detail.suits}
              </p>
            </Reveal>

            {detail.benefits.length > 0 && (
              <Reveal>
                <List title="What it is for" items={detail.benefits} />
              </Reveal>
            )}

            <Reveal>
              <h2 className="text-3xl font-semibold text-espresso-900">
                What happens
              </h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                {guide.steps.map((step, index) => (
                  <li key={step} className="rounded-3xl bg-cream p-6">
                    <span className="font-display text-3xl text-clay-700 italic">
                      0{index + 1}
                    </span>
                    <p className="mt-2 leading-7">{step}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="grid gap-10 sm:grid-cols-2">
              <List title="Before your visit" items={guide.before} />
              <List title="Aftercare" items={guide.after} />
            </Reveal>

            <Reveal className="rounded-[2rem] border border-clay-300 bg-blush/50 p-8">
              <List
                title="Speak to us first if you have"
                items={[...guide.cautions, ...(detail.cautions ?? [])]}
              />
              <p className="mt-4 text-sm leading-7 text-muted">
                This is general information, not medical advice. We confirm
                whether a treatment is suitable at your consultation, and results
                differ from person to person.
              </p>
            </Reveal>
          </div>

          <aside className="self-start rounded-[2rem] bg-espresso-900 p-8 text-ivory shadow-soft lg:sticky lg:top-28">
            <p className="text-sm text-champagne">From</p>
            <p className="font-display text-5xl font-semibold">
              {formatNaira(treatment.price)}
            </p>
            <dl className="mt-6">
              {facts.map((fact) => (
                <div key={fact.label} className="border-t border-white/15 py-3">
                  <dt className="text-xs tracking-[0.14em] text-ivory/70 uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 grid gap-3">
              <ButtonLink href={bookTreatmentHref(treatment.slug)} variant="light">
                Book now
              </ButtonLink>
              <ButtonLink href={enquiry} target="_blank" rel="noreferrer">
                Ask a question
              </ButtonLink>
            </div>
          </aside>
        </Container>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold text-espresso-900">
              Common questions
            </h2>
            <div className="mt-6 space-y-3">
              {faqs.slice(1, 5).map((faq) => (
                <details
                  key={faq.question}
                  name="faq"
                  className="rounded-3xl bg-white px-6"
                >
                  <summary className="min-h-14 cursor-pointer py-4 font-display text-xl font-semibold text-espresso-900">
                    {faq.question}
                  </summary>
                  <p className="pb-5 leading-7 text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-semibold text-espresso-900">
              You may also like
            </h2>
            <ul className="mt-6 space-y-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={treatmentHref(item.slug)}
                    className="flex min-h-20 items-center justify-between gap-4 rounded-3xl bg-white px-6 py-4 transition-[translate] duration-300 hover:-translate-y-0.5"
                  >
                    <span className="font-display text-xl font-semibold text-espresso-900">
                      {item.name}
                    </span>
                    <span className="shrink-0 font-semibold text-clay-700">
                      {formatNaira(item.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
