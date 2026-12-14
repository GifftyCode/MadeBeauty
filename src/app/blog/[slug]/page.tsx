import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/PostCard";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { ScriptHeading } from "@/components/ui/ScriptHeading";
import { bookingHref } from "@/config/navigation";
import { posts, readingMinutes } from "@/config/posts";

// Every article is built in advance; this keeps a true 404 for unknown ones.
export const instant = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

const find = (slug: string) => posts.find((post) => post.slug === slug);

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = find((await params).slug);
  if (!post) return { title: "Article not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = find((await params).slug);
  if (!post) notFound();

  // Same category first, then the rest.
  const related = posts
    .filter((item) => item.slug !== post.slug)
    .toSorted(
      (a, b) =>
        Number(b.category === post.category) -
        Number(a.category === post.category),
    )
    .slice(0, 3);

  return (
    <>
      <PageHero
        crumb={post.category}
        parent={{ label: "Blog", href: "/blog" }}
        lead=""
        accent={post.category}
        text={`${readingMinutes(post)} min read · MadeBeauty team`}
        image={post.image}
        alt={post.alt}
        as="h2"
      />

      <article className="bg-white py-16 lg:py-24">
        <Container className="max-w-3xl">
          <h1 className="text-4xl font-semibold text-balance text-espresso-900 sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-xl leading-9 text-espresso-700">
            {post.excerpt}
          </p>

          {post.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-3xl font-semibold text-espresso-900">
                {section.heading}
              </h2>
              {section.text.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-lg leading-9 text-muted">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <p className="mt-12 rounded-3xl bg-cream p-6 text-sm leading-7 text-muted">
            This article is general information, not medical advice. For a
            concern of your own, please speak to a qualified professional.
          </p>
          <ButtonLink href={bookingHref} className="mt-8">
            Book a consultation
          </ButtonLink>
        </Container>
      </article>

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
    </>
  );
}
