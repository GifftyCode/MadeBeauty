import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { StarterPostsButton } from "@/components/admin/PostEditor";
import { ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { formatDay } from "@/lib/time";

export const metadata: Metadata = { title: "Blog" };

export default function AdminBlogPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Articles />
    </Suspense>
  );
}

async function Articles() {
  await connection();
  await requireAdmin();
  const rows = await db.post.findMany({
    orderBy: [{ published: "asc" }, { publishedAt: "desc" }, { updatedAt: "desc" }],
  });

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">Blog</h1>
        <ButtonLink href="/admin/blog/new">Write an article</ButtonLink>
      </div>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        Drafts are only visible here. An article appears on the website when you publish it.
      </p>

      {rows.length === 0 ? (
        <div className="mt-8 rounded-4xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-display text-2xl font-semibold">Nothing here yet</h2>
          <p className="mt-2 mb-5 text-muted">
            The website is showing its built-in starter articles. Load them here to edit or remove them.
          </p>
          <StarterPostsButton />
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {rows.map((row) => (
            <li key={row.id}>
              <Link href={`/admin/blog/${row.id}`} className="flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
                <span className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
                  <Image src={row.image} alt="" fill sizes="5rem" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
                    {row.published ? "Published" : "Draft"} · {row.category}
                  </span>
                  <span className="mt-1 block font-semibold text-espresso-900">{row.title}</span>
                  <span className="mt-1 block text-xs text-muted">Last changed {formatDay(row.updatedAt)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
