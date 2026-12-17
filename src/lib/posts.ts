import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { posts as starterPosts, type Post } from "@/config/posts";
import { db } from "./db";
import { formatBody, parseBody } from "./post-body";

export const POSTS_TAG = "posts";

/**
 * Published articles, newest first. The starter articles are shown until the
 * table has been filled, or if the database cannot be reached.
 */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("minutes");

  try {
    if (await db.post.count()) {
      const rows = await db.post.findMany({
        where: { published: true },
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
      });
      return rows.map((row) => ({
        slug: row.slug,
        title: row.title,
        category: row.category,
        excerpt: row.excerpt,
        image: row.image,
        alt: row.alt,
        sections: parseBody(row.body),
      }));
    }
  } catch (error) {
    console.error("Articles could not be read from the database", error);
  }
  return starterPosts;
}

export async function findPost(slug: string) {
  return (await getPosts()).find((post) => post.slug === slug);
}

/** Copies the starter articles into an empty table so they can be edited. */
export async function seedStarterPosts() {
  if ((await db.post.count()) > 0) return 0;
  const now = Date.now();
  const { count } = await db.post.createMany({
    data: starterPosts.map(({ sections, ...post }, index) => ({
      ...post,
      body: formatBody(sections),
      published: true,
      // A minute apart, so they keep their current order.
      publishedAt: new Date(now - index * 60_000),
    })),
    skipDuplicates: true,
  });
  return count;
}
