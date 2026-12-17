import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { bookingHref } from "@/config/navigation";
import { readingMinutes, type Post } from "@/config/posts";

/** An article as readers see it. Also used for the admin preview. */
export function ArticleView({ post }: { post: Post }) {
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

          {post.sections.map((section, index) => (
            <section key={index} className="mt-10">
              {section.heading && (
                <h2 className="text-3xl font-semibold text-espresso-900">
                  {section.heading}
                </h2>
              )}
              {section.text.map((paragraph, line) => (
                <p key={line} className="mt-4 text-lg leading-9 text-muted">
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
    </>
  );
}
