import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/content";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://usman-khan-dev.vercel.app").replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: "2026-12-14",
      changeFrequency: "monthly",
      priority: 1,
    },
    ...caseStudies.map((study) => ({
      url: `${siteUrl}/projects/${study.slug}`,
      lastModified: "2026-12-14",
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
