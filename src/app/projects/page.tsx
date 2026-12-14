import type { Metadata } from "next";
import Link from "next/link";
import { profile, projects } from "@/lib/content";
import { serializeJsonLd, siteUrl } from "@/lib/seo";
import ProjectCard from "@/components/ProjectCard";

const pageTitle = `Engineering Case Studies & Projects | ${profile.name}`;
const pageDescription =
  "In-depth software engineering case studies covering multi-tenant SaaS, PostgreSQL RLS, fintech APIs, ERP/POS platforms, and LLM-powered products by Muhammad Usman Khan.";
const pageUrl = `${siteUrl}/projects`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: profile.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#collection`,
      url: pageUrl,
      name: "Engineering Case Studies & Projects",
      description: pageDescription,
      inLanguage: "en",
      isPartOf: { "@id": `${siteUrl}/#website` },
      author: { "@id": `${siteUrl}/#person` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          url: `${siteUrl}/projects/${project.slug}`,
        })),
      },
    },
  ],
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-12 md:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="font-medium text-ink">
            Projects
          </li>
        </ol>
      </nav>

      <header className="mt-8 border-b border-line pb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          Engineering Case Studies &amp; Production Systems
        </h1>
        <p className="mt-5 max-w-3xl font-serif text-xl leading-relaxed text-muted">
          Architectural breakdowns, data models, security boundaries, and technical trade-offs across
          multi-tenant SaaS, fintech APIs, ERP/POS platforms, and LLM-powered products.
        </p>
      </header>

      <section aria-label="All engineering case studies" className="mt-12">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} large={p.featured} />
          ))}
        </div>
      </section>

      <section className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm">
        <Link href="/" className="font-medium text-accent hover:underline">
          ← Back to portfolio
        </Link>
        <Link href="/#contact" className="font-medium text-accent hover:underline">
          Discuss a role or project →
        </Link>
      </section>
    </div>
  );
}
