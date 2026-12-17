"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { serviceCategories } from "@/config/services";
import { treatmentHref, type Treatment } from "@/config/treatments";
import { cn } from "@/lib/cn";
import { formatNaira } from "@/lib/money";

/** Matches every word typed against the treatment and its category. */
type Catalogue = { id: string; note?: string; treatments: Treatment[] }[];

function search(treatmentCategories: Catalogue, query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return serviceCategories.flatMap((category) => {
    const details = treatmentCategories.find((c) => c.id === category.id);
    if (!details) return [];
    const treatments = details.treatments.filter((treatment) => {
      const haystack =
        `${category.title} ${treatment.name} ${treatment.summary}`.toLowerCase();
      return words.every((word) => haystack.includes(word));
    });
    return treatments.length
      ? [{ ...category, note: details.note, treatments }]
      : [];
  });
}

function Directory({
  catalogue,
  initialQuery,
}: {
  catalogue: Catalogue;
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const results = search(catalogue, query);
  const count = results.reduce((n, c) => n + c.treatments.length, 0);

  // The list is redrawn once the address is read, which loses the browser's
  // own jump to a category, so make it again.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <div className="border-b border-line bg-white py-8">
        <Container>
          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="mx-auto max-w-xl"
          >
            <label htmlFor="treatment-search" className="sr-only">
              Search treatments
            </label>
            <input
              id="treatment-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try facial or massage"
              className="min-h-13 w-full rounded-full border border-clay-300 bg-ivory px-6 text-espresso-900 placeholder:text-muted"
            />
          </form>

          <nav aria-label="Treatment categories" className="mt-5">
            <ul className="flex flex-wrap justify-center gap-2">
              {results.map((category) => (
                <li key={category.id}>
                  <a
                    href={`#${category.id}`}
                    className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm text-espresso-700 transition-colors hover:border-clay-700 hover:bg-clay-700 hover:text-ivory"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p role="status" className="mt-3 text-center text-sm text-muted">
            {query.trim() &&
              `${count} ${count === 1 ? "treatment" : "treatments"} found`}
          </p>
        </Container>
      </div>

      {results.length === 0 && (
        <Container className="py-24 text-center">
          <p className="text-lg text-espresso-700">
            Nothing matches &ldquo;{query.trim()}&rdquo;. Try another word, or
            ask us.
          </p>
          <Button onClick={() => setQuery("")} className="mt-8">
            Show all treatments
          </Button>
        </Container>
      )}

      {results.map((category, index) => (
        <section
          key={category.id}
          id={category.id}
          aria-label={category.title}
          className={cn(
            "scroll-mt-24 py-16 lg:py-24",
            index % 2 ? "bg-cream" : "bg-white",
          )}
        >
          <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div className="self-start text-center lg:sticky lg:top-28 lg:text-left">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[3rem_1.25rem]">
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  sizes="(min-width: 64rem) 28rem, 100vw"
                  className="object-cover"
                />
              </div>
              <ScriptHeading
                lead=""
                accent={category.title}
                className="mt-8 text-3xl sm:text-4xl"
              />
              <p className="mt-4 leading-8 text-espresso-700">{category.text}</p>
              {category.note && (
                <p className="mt-4 border-l-2 border-clay-500 pl-4 text-left text-sm leading-7 text-muted">
                  {category.note}
                </p>
              )}
            </div>

            <ul className="grid content-start gap-4 sm:grid-cols-2">
              {category.treatments.map((treatment) => (
                <li
                  key={treatment.slug}
                  className="flex flex-col rounded-3xl border border-line bg-white p-6 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-soft"
                >
                  {treatment.image && (
                    <div className="relative -mx-2 -mt-2 mb-5 aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image
                        src={treatment.image}
                        alt={treatment.alt || treatment.name}
                        fill
                        sizes="(min-width: 64rem) 20rem, (min-width: 40rem) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <h3 className="text-2xl font-semibold text-espresso-900">
                    <Link
                      href={treatmentHref(treatment.slug)}
                      className="hover:text-clay-700"
                    >
                      {treatment.name}
                    </Link>
                  </h3>
                  <p className="mt-2 grow text-sm leading-7 text-muted">
                    {treatment.summary}
                  </p>
                  <p className="mt-4 flex items-baseline justify-between gap-3 border-t border-line pt-4">
                    <span className="text-xs text-muted">
                      {treatment.minutes} mins
                    </span>
                    <span className="font-semibold text-clay-700">
                      From {formatNaira(treatment.price)}
                    </span>
                  </p>
                  <Link
                    href={treatmentHref(treatment.slug)}
                    className="group mt-3 inline-flex min-h-10 items-center gap-2 self-start text-xs font-semibold tracking-[0.18em] text-clay-800 uppercase"
                  >
                    View details
                    <span className="sr-only">: {treatment.name}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}
    </>
  );
}

function DirectoryFromUrl({ catalogue }: { catalogue: Catalogue }) {
  const query = useSearchParams().get("q") ?? "";
  // The key starts the box afresh when the address changes.
  return <Directory key={query} catalogue={catalogue} initialQuery={query} />;
}

export function ServiceDirectory({ catalogue }: { catalogue: Catalogue }) {
  return (
    <Suspense fallback={<Directory catalogue={catalogue} initialQuery="" />}>
      <DirectoryFromUrl catalogue={catalogue} />
    </Suspense>
  );
}
