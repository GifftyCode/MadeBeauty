import type { MetadataRoute } from "next";
import { allNavLinks, legalLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { treatmentHref } from "@/config/treatments";
import { getTreatmentSlugs } from "@/lib/catalogue";
import { getPosts } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [slugs, posts] = await Promise.all([getTreatmentSlugs(), getPosts()]);
  const paths = [
    ...allNavLinks.map((link) => link.href),
    ...slugs.map(treatmentHref),
    ...posts.map((post) => `/blog/${post.slug}`),
    "/book",
    ...legalLinks.map((link) => link.href),
  ];

  return paths.map((path) => ({ url: new URL(path, siteConfig.url).href }));
}
