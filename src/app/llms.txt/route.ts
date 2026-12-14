import { caseStudies, experience, openSource, profile, skills } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${profile.name} — ${profile.title}`,
    "",
    `> ${profile.headline}`,
    "",
    `- Location: ${profile.location}`,
    `- Education: ${profile.education}`,
    `- Availability: ${profile.availability}`,
    `- Website: ${siteUrl}`,
    `- Projects Index: ${siteUrl}/projects`,
    `- GitHub: ${profile.social.github}`,
    ...(profile.social.linkedin ? [`- LinkedIn: ${profile.social.linkedin}`] : []),
    ...(profile.social.x ? [`- X: ${profile.social.x}`] : []),
    `- Email: ${profile.email}`,
    "",
    "## Case Studies",
    "",
    ...caseStudies.map(
      (study) => `- [${study.name}](${siteUrl}/projects/${study.slug}): ${study.summary}`
    ),
    "",
    "## Experience",
    "",
    ...experience.map(
      (entry) => `- ${entry.role}, ${entry.organization} (${entry.period})`
    ),
    "",
    "## Technical Capabilities",
    "",
    ...skills.map((group) => `- ${group.group}: ${group.items.join(", ")}`),
    "",
    "## Open Source",
    "",
    `- [${openSource.project} PR #${openSource.number} — ${openSource.title}](${openSource.url}): ${openSource.summary}`,
    "",
  ];

  return lines.join("\n");
}

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
