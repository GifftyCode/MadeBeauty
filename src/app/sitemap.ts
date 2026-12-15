import type { MetadataRoute } from "next";
import { allNavLinks, legalLinks } from "@/config/navigation";
import { posts } from "@/config/posts";
import { siteConfig } from "@/config/site";
import { treatmentHref, treatmentCategories } from "@/config/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...allNavLinks.map((link) => link.href),
    ...treatmentCategories.flatMap((category) =>
      category.treatments.map((treatment) => treatmentHref(treatment.name)),
    ),
    ...posts.map((post) => `/blog/${post.slug}`),
    "/book",
    ...legalLinks.map((link) => link.href),
  ];

  return paths.map((path) => ({ url: new URL(path, siteConfig.url).href }));
}
