import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/blog/ArticleView";
import { PostCard } from "@/components/blog/PostCard";
import { Container } from "@/components/ui/Container";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { summarise } from "@/config/posts";
import { findPost, getPosts } from "@/lib/posts";

// Published articles are built in advance; this keeps a true 404 for unknown ones.
export const instant = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  // The build needs at least one address, even when nothing is published.
  return posts.length ? posts.map((post) => ({ slug: post.slug })) : [{ slug: "example" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await findPost((await params).slug);
  if (!post) return { title: "Article not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await findPost((await params).slug);
  if (!post) notFound();

  // Same category first, then the rest.
  const related = (await getPosts())
    .filter((item) => item.slug !== post.slug)
    .toSorted(
      (a, b) =>
        Number(b.category === post.category) -
        Number(a.category === post.category),
    )
    .slice(0, 3)
    .map(summarise);

  return (
    <>
      <ArticleView post={post} />

      {related.length > 0 && (
      <section className="bg-cream py-16 lg:py-24">
        <Container>
          <ScriptHeading lead="Keep" accent="Reading" className="text-center" />
          <ul className="mt-12 grid gap-8 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <PostCard post={item} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
      )}
    </>
  );
}
