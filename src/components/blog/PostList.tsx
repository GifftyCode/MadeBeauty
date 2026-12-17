"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { PostSummary } from "@/config/posts";
import { cn } from "@/lib/cn";
import { PostCard } from "./PostCard";

const all = "All";

export function PostList({ posts }: { posts: PostSummary[] }) {
  const postCategories = [...new Set(posts.map((post) => post.category))];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(all);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = posts.filter((post) => {
    const text =
      `${post.title} ${post.category} ${post.excerpt}`.toLowerCase();
    return (
      (category === all || post.category === category) &&
      words.every((word) => text.includes(word))
    );
  });
  // The large card only makes sense on the unfiltered list.
  const filtering = words.length > 0 || category !== all;
  const [first, ...rest] = results;
  const grid = filtering ? results : rest;

  return (
    <section aria-label="Articles" className="bg-white py-12 lg:py-16">
      <Container>
        <label htmlFor="post-search" className="sr-only">
          Search articles
        </label>
        <input
          id="post-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search articles"
          className="mx-auto block min-h-13 w-full max-w-xl rounded-full border border-clay-300 bg-ivory px-6 text-espresso-900 placeholder:text-muted"
        />

        <ul className="mt-5 flex flex-wrap justify-center gap-2">
          {[all, ...postCategories].map((item) => (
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
          {filtering &&
            `${results.length} ${results.length === 1 ? "article" : "articles"} found`}
        </p>

        {results.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-lg text-espresso-700">
              Nothing matches that yet.
            </p>
            <Button
              onClick={() => {
                setQuery("");
                setCategory(all);
              }}
              className="mt-8"
            >
              Show all articles
            </Button>
          </div>
        )}

        {!filtering && first && (
          <div className="mt-8">
            <PostCard post={first} featured />
          </div>
        )}

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {grid.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
