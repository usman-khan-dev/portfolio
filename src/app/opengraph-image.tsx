import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const siteHost = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://usman-khan-dev.vercel.app")
  .replace(/^https?:\/\//, "")
  .replace(/\/$/, "");

export default function OpenGraphImage() {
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
        <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: 24, color: "#5cc4a0" }}>
          <span>{profile.title}</span>
          <span style={{ color: "#2a3034" }}>•</span>
          <span style={{ color: "#9ba5a8" }}>{profile.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.08 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 28, color: "#9ba5a8", lineHeight: 1.4, maxWidth: "960px" }}>
            {profile.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2a3034",
            paddingTop: "24px",
            fontSize: 22,
            color: "#9ba5a8",
          }}
        >
          <span>Next.js · NestJS · TypeScript · PostgreSQL · AI</span>
          <span style={{ color: "#5cc4a0" }}>{siteHost}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
