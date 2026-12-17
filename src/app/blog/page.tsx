import type { Metadata } from "next";
import { PostList } from "@/components/blog/PostList";
import { PageHero } from "@/components/ui/PageHero";
import { summarise } from "@/config/posts";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Skincare tips and wellness reading from MadeBeauty Spa & Skin Clinic.",
};

export default async function BlogPage() {
  const posts = (await getPosts()).map(summarise);
  return (
    <>
      <PageHero
        crumb="Blog"
        lead="The Glow"
        accent="Journal"
        text="Plain, practical reading on skin, body and feeling well."
        image="/images/about/welcome.jpg"
        alt="Rolled towel, care lotion, candle and pink tulips"
      />
      <PostList posts={posts} />
    </>
  );
}
