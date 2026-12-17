import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { ArticleView } from "@/components/blog/ArticleView";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { parseBody } from "@/lib/post-body";

export const metadata: Metadata = { title: "Preview" };

export function generateStaticParams() {
  return [{ id: "example" }];
}

export default function PreviewPage({ params }: PageProps<"/admin/blog/[id]/preview">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Preview params={params} />
    </Suspense>
  );
}

async function Preview({ params }: Pick<PageProps<"/admin/blog/[id]/preview">, "params">) {
  await connection();
  await requireAdmin();
  const row = await db.post.findUnique({ where: { id: (await params).id } });
  if (!row) notFound();

  return (
    <>
      <p className="mb-6 rounded-3xl border border-clay-300 bg-blush/60 px-6 py-4 text-sm text-espresso-900">
        This is a preview of the last saved version{row.published ? "." : ". Readers cannot see it until you publish it."}{" "}
        <Link href={`/admin/blog/${row.id}`} className="font-semibold text-clay-800 underline">
          Back to editing
        </Link>
      </p>
      <div className="overflow-hidden rounded-4xl bg-white">
        <ArticleView post={{ ...row, sections: parseBody(row.body) }} />
      </div>
    </>
  );
}
