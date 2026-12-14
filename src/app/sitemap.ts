import type { MetadataRoute } from "next";
import { caseStudies, profile } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestCaseStudyDate = caseStudies.reduce(
    (latest, study) => (study.updatedAt > latest ? study.updatedAt : latest),
    profile.updatedAt
  );

  return [
    {
      url: siteUrl,
      lastModified: profile.updatedAt,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/projects`,
      lastModified: latestCaseStudyDate,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...caseStudies.map((study) => {
      const images = study.screenshots
        .filter((shot): shot is typeof shot & { src: string } => Boolean(shot.src))
        .map((shot) => `${siteUrl}${shot.src}`);

      return {
        url: `${siteUrl}/projects/${study.slug}`,
        lastModified: study.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        ...(images.length > 0 ? { images } : {}),
      };
    }),
  ];
}
