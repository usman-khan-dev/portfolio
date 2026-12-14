import type { Metadata } from "next";
import { Schibsted_Grotesk, Source_Serif_4 } from "next/font/google";
import { profile } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";

const grotesk = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif" });

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://usman-khan-dev.vercel.app").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: profile.seo.title,
  description: profile.seo.description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "Muhammad Usman Khan",
    "Usman Khan",
    "Software Engineer",
    "Full-Stack Software Engineer",
    "Next.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "AI Engineer",
    "SaaS",
    "Lahore",
    "Pakistan",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: profile.seo.title,
    description: profile.seo.description,
    url: siteUrl,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: profile.seo.title,
    description: profile.seo.description,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

const sameAs = [
  profile.social.github,
  profile.social.linkedin,
  "https://x.com/progrmrusman",
].filter((url): url is string => Boolean(url));

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.title,
      description: profile.seo.description,
      url: siteUrl,
      email: `mailto:${profile.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressCountry: "Pakistan",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Malakand",
      },
      knowsAbout: [
        "Next.js",
        "NestJS",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "AI Engineering",
        "SaaS Architecture",
      ],
      sameAs,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: profile.seo.title,
      description: profile.seo.description,
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${grotesk.variable} ${serif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}` }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <Nav name={profile.name} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
