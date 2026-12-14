import type { Metadata } from "next";
import { PostList } from "@/components/blog/PostList";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Skincare tips and wellness reading from MadeBeauty Spa & Skin Clinic.",
};

export default function BlogPage() {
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
      <PostList />
    </>
  );
}
