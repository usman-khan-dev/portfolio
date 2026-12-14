import { ImageResponse } from "next/og";
import { caseStudies, profile } from "@/lib/content";
import { siteHost } from "@/lib/seo";

export const alt = "Engineering Case Study — Muhammad Usman Khan";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);

  const eyebrow = study ? study.category : profile.title;
  const status = study ? study.status : profile.location;
  const title = study ? study.name : profile.name;
  const summary = truncate(study ? study.summary : profile.headline, 160);
  const stack = study ? study.tech.slice(0, 5).join(" · ") : "Next.js · NestJS · TypeScript · PostgreSQL · AI";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#111416",
          color: "#e8ebea",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: 22, color: "#5cc4a0" }}>
          <span>{eyebrow}</span>
          <span style={{ color: "#2a3034" }}>•</span>
          <span style={{ color: "#9ba5a8" }}>{status}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 58, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.08 }}>
            {title}
          </div>
          <div style={{ fontSize: 26, color: "#9ba5a8", lineHeight: 1.4, maxWidth: "980px" }}>
            {summary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2a3034",
            paddingTop: "24px",
            fontSize: 20,
            color: "#9ba5a8",
          }}
        >
          <span>{stack}</span>
          <span style={{ color: "#5cc4a0" }}>
            {profile.name} · {siteHost}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
