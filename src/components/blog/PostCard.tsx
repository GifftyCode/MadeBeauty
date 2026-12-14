import Image from "next/image";
import Link from "next/link";
import { readingMinutes, type Post } from "@/config/posts";
import { cn } from "@/lib/cn";

type PostCardProps = { post: Post; featured?: boolean };

export function PostCard({ post, featured = false }: PostCardProps) {
  return (
    <article
      className={cn(
        "group relative",
        featured && "grid items-center gap-8 lg:grid-cols-2",
      )}
    >
      <div className="relative aspect-[5/4] overflow-hidden rounded-[3rem_1.25rem]">
        <Image
          src={post.image}
          alt={post.alt}
          fill
          sizes={
            featured
              ? "(min-width: 64rem) 36rem, 100vw"
              : "(min-width: 64rem) 24rem, (min-width: 40rem) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className={featured ? "" : "mt-5"}>
        <p className="text-xs tracking-[0.18em] text-clay-700 uppercase">
          {featured && "Featured · "}
          {post.category} · {readingMinutes(post)} min read
        </p>
        <h2
          className={cn(
            "mt-3 font-semibold text-balance text-espresso-900",
            featured ? "text-4xl" : "text-2xl",
          )}
        >
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 leading-7 text-muted">{post.excerpt}</p>
      </div>
    </article>
  );
}
