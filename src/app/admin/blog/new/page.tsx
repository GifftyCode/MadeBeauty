import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { PostEditor } from "@/components/admin/PostEditor";
import { requireAdmin } from "@/lib/admin";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "New article" };

export default function NewPostPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading…</p>}>
      <Editor />
    </Suspense>
  );
}

async function Editor() {
  await connection();
  await requireAdmin();
  const categories = [...new Set((await getPosts()).map((post) => post.category))];
  return (
    <>
      <h1 className="mb-8 font-display text-4xl font-semibold text-espresso-900 sm:text-5xl">
        Write an article
      </h1>
      <PostEditor categories={categories} />
    </>
  );
}
