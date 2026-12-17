import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { unpublishPost } from "@/app/actions/admin-blog";
import { DeletePostForm, PostEditor } from "@/components/admin/PostEditor";
import { Button, ButtonLink } from "@/components/ui/Button";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Edit article" };

export function generateStaticParams() {
  return [{ id: "example" }];
}

export default function EditPostPage({ params }: PageProps<"/admin/blog/[id]">) {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Editor params={params} />
    </Suspense>
  );
}

async function Editor({ params }: Pick<PageProps<"/admin/blog/[id]">, "params">) {
  await connection();
  await requireAdmin();
  const [post, categories] = await Promise.all([
    db.post.findUnique({ where: { id: (await params).id } }),
    db.post.findMany({ distinct: ["category"], select: { category: true } }),
  ]);
  if (!post) notFound();

  return (
    <>
      <p className="text-xs font-semibold tracking-[0.14em] text-clay-800 uppercase">
        {post.published ? "Published" : "Draft"}
      </p>
      <div className="mt-2 mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
          Edit article
        </h1>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/admin/blog/${post.id}/preview`} variant="outline" prefetch={false}>
            Preview
          </ButtonLink>
          {post.published && (
            <form action={unpublishPost}>
              <input type="hidden" name="id" value={post.id} />
              <Button type="submit" variant="outline">Unpublish</Button>
            </form>
          )}
        </div>
      </div>
      <PostEditor
        key={`${post.id}-${post.published}`}
        post={post}
        categories={categories.map((row) => row.category)}
      />
      <div className="mt-8 rounded-4xl bg-white p-6 shadow-sm sm:p-8">
        <h2 className="mb-4 font-display text-2xl font-semibold text-espresso-900">Delete</h2>
        <DeletePostForm id={post.id} />
      </div>
    </>
  );
}
