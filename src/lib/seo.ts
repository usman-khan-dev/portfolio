import type { CaseStudy } from "./schema";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://usman-khan-dev.vercel.app").replace(/\/$/, "");
export const siteHost = siteUrl.replace(/^https?:\/\//, "");

/** Serializes JSON-LD safely for inline <script> tags by escaping `<`. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const utcDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** Formats a YYYY-MM-DD date string deterministically in UTC. */
export function formatIsoDate(isoDate: string): string {
  return utcDateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}

/** Ranks other case studies by overlapping tech stack and category terms. */
export function getRelatedCaseStudies(current: CaseStudy, all: CaseStudy[], limit = 3): CaseStudy[] {
  const currentTech = new Set(current.tech.map((t) => t.toLowerCase()));
  const currentCategoryWords = new Set(
    current.category
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length > 2)
  );

  return all
    .map((candidate, index) => ({ candidate, index }))
    .filter(({ candidate }) => candidate.slug !== current.slug)
    .map(({ candidate, index }) => {
      const techOverlap = candidate.tech.filter((t) => currentTech.has(t.toLowerCase())).length;
      const categoryOverlap = candidate.category
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 2 && currentCategoryWords.has(word)).length;

      return {
        candidate,
        index,
        score: techOverlap * 3 + categoryOverlap,
      };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}
