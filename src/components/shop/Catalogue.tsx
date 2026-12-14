"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { productCategories, products, type Product } from "@/config/products";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { formatNaira } from "@/lib/money";

const sorts: Record<
  string,
  { label: string; compare?: (a: Product, b: Product) => number }
> = {
  featured: { label: "Featured" },
  "price-up": { label: "Price: low to high", compare: (a, b) => a.price - b.price },
  "price-down": { label: "Price: high to low", compare: (a, b) => b.price - a.price },
  name: { label: "Name: A to Z", compare: (a, b) => a.name.localeCompare(b.name) },
};

const all = "All";

const orderLink = (product: Product) =>
  `${siteConfig.whatsapp}?text=${encodeURIComponent(
    `Hello, I would like to order ${product.name} (${product.size}).`,
  )}`;

export function Catalogue() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(all);
  const [sort, setSort] = useState("featured");

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = products.filter((product) => {
    const text =
      `${product.name} ${product.category} ${product.summary}`.toLowerCase();
    return (
      (category === all || product.category === category) &&
      words.every((word) => text.includes(word))
    );
  });
  const compare = sorts[sort].compare;
  const results = compare ? matches.toSorted(compare) : matches;

  function reset() {
    setQuery("");
    setCategory(all);
  }

  return (
    <section aria-label="Products" className="bg-white py-12 lg:py-16">
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
            className="min-h-13 grow rounded-full border border-clay-300 bg-ivory px-6 text-espresso-900 placeholder:text-muted"
          />
          <label htmlFor="product-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="product-sort"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
            className="min-h-13 rounded-full border border-clay-300 bg-ivory px-6 text-espresso-900"
          >
            {Object.entries(sorts).map(([value, option]) => (
              <option key={value} value={value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {[all, ...productCategories].map((item) => (
            <li key={item}>
              <button
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={cn(
                  "min-h-10 cursor-pointer rounded-full border px-4 text-sm transition-colors",
                  category === item
                    ? "border-clay-700 bg-clay-700 text-ivory"
                    : "border-line text-espresso-700 hover:border-clay-700",
                )}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>

        <p role="status" className="mt-4 text-center text-sm text-muted">
          {results.length} {results.length === 1 ? "product" : "products"}
        </p>

        {results.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg text-espresso-700">
              Nothing matches that yet.
            </p>
            <Button onClick={reset} className="mt-8">
              Show all products
            </Button>
          </div>
        ) : (
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {results.map((product) => (
              <li key={product.name} className="flex flex-col text-center">
                <div className="group relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[1.5rem] bg-cream">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(min-width: 64rem) 18rem, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-5 text-xs tracking-[0.18em] text-muted uppercase">
                  {product.category} · {product.size}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-balance text-espresso-900 sm:text-2xl">
                  {product.name}
                </h2>
                <p className="mt-2 grow text-sm leading-6 text-muted">
                  {product.summary}
                </p>
                <p className="mt-3 font-semibold text-clay-700">
                  {formatNaira(product.price)}
                </p>
                <a
                  href={orderLink(product)}
                  target="_blank"
                  rel="noreferrer"
                  className="mx-auto mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-clay-700 px-5 text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase transition-colors hover:bg-clay-700 hover:text-ivory"
                >
                  <WhatsAppIcon />
                  Order
                  <span className="sr-only">
                    {product.name} on WhatsApp (opens in a new tab)
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
