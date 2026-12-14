import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Code, ExternalLink, Image as ImageIcon } from "lucide-react";
import { caseStudies, profile } from "@/lib/content";
import { formatIsoDate, getRelatedCaseStudies, serializeJsonLd, siteUrl } from "@/lib/seo";
import Tag from "@/components/Tag";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};

  const pageUrl = `${siteUrl}/projects/${study.slug}`;

  return {
    title: study.seo.title,
    description: study.seo.description,
    alternates: { canonical: `/projects/${study.slug}` },
    openGraph: {
      title: study.seo.title,
      description: study.seo.description,
      url: pageUrl,
      siteName: profile.name,
      locale: "en_US",
      type: "article",
      publishedTime: `${study.publishedAt}T00:00:00Z`,
      modifiedTime: `${study.updatedAt}T00:00:00Z`,
      authors: [profile.name],
      tags: study.tech,
    },
    twitter: {
      card: "summary_large_image",
      title: study.seo.title,
      description: study.seo.description,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const pageUrl = `${siteUrl}/projects/${study.slug}`;
  const hasExternalApp = Boolean(study.links.live || study.links.repo);
  const relatedStudies = getRelatedCaseStudies(study, caseStudies, 3);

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
            item: `${siteUrl}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: study.name,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "TechArticle",
        "@id": `${pageUrl}#article`,
        headline: study.name,
        description: study.seo.description,
        url: pageUrl,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
        datePublished: `${study.publishedAt}T00:00:00Z`,
        dateModified: `${study.updatedAt}T00:00:00Z`,
        inLanguage: "en",
        author: { "@id": `${siteUrl}/#person` },
        publisher: { "@id": `${siteUrl}/#person` },
        keywords: study.tech,
        image: `${pageUrl}/opengraph-image`,
        proficiencyLevel: "Expert",
        ...(hasExternalApp ? { about: { "@id": `${pageUrl}#software` } } : {}),
      },
      ...(hasExternalApp
        ? [
            {
              "@type": "SoftwareApplication",
              "@id": `${pageUrl}#software`,
              name: study.name,
              description: study.summary,
              applicationCategory: study.category,
              operatingSystem: study.operatingSystem,
              url: study.links.live ?? study.links.repo,
              author: { "@id": `${siteUrl}/#person` },
            },
          ]
        : []),
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-12 md:pt-20">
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
          <li>
            <Link href="/projects" className="transition-colors hover:text-ink">
              Projects
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="font-medium text-ink">
            {study.name}
          </li>
        </ol>
      </nav>

      <header className="mt-8 border-b border-line pb-10">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="text-muted">{study.category}</span>
          <span className="rounded-full bg-accent-soft px-3 py-0.5 font-medium text-accent">
            {study.status}
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          {study.name}
        </h1>
        <p className="mt-5 font-serif text-xl leading-relaxed text-muted">
          {study.summary}
        </p>
        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
          <div>
            <dt className="inline font-medium text-ink">Role: </dt>
            <dd className="inline">{study.role}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-ink">Timeline: </dt>
            <dd className="inline">{study.period}</dd>
          </div>
          <div>
            <dt className="inline font-medium text-ink">Updated: </dt>
            <dd className="inline">
              <time dateTime={study.updatedAt}>{formatIsoDate(study.updatedAt)}</time>
            </dd>
          </div>
        </dl>
        {(study.links.live || study.links.repo) && (
          <div className="mt-7 flex flex-wrap gap-3">
            {study.links.live && (
              <a
                href={study.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent"
              >
                <ExternalLink size={15} aria-hidden />
                Visit live site
              </a>
            )}
            {study.links.repo && (
              <a
                href={study.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:border-ink"
              >
                <Code size={15} aria-hidden />
                Source code
              </a>
            )}
          </div>
        )}
      </header>

      <section aria-labelledby="screenshots-title" className="mt-12">
        <h2 id="screenshots-title" className="text-2xl font-semibold tracking-tight">
          Product Preview
        </h2>
        <div className="mt-6 grid gap-8">
          {study.screenshots.map((shot, idx) => (
            <figure key={shot.src ?? shot.label ?? shot.caption} className="rounded-lg border border-line bg-card p-4">
              {shot.src ? (
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1200}
                  height={720}
                  loading={idx === 0 ? "eager" : "lazy"}
                  fetchPriority={idx === 0 ? "high" : undefined}
                  unoptimized
                  className="h-auto w-full rounded-md border border-line"
                />
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-md border border-dashed border-line bg-bg px-6 text-center">
                  <ImageIcon size={28} className="text-muted" aria-hidden />
                  <p className="mt-3 font-medium text-ink">{shot.label ?? "Screenshot placeholder"}</p>
                  <p className="mt-1 max-w-md text-sm text-muted">{shot.alt}</p>
                </div>
              )}
              <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section aria-labelledby="problem-solution-title" className="mt-14 grid gap-8 md:grid-cols-2">
        <div>
          <h2 id="problem-solution-title" className="text-2xl font-semibold tracking-tight">
            The Problem
          </h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-muted marker:text-accent">
            {study.problem.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">The Solution</h2>
          <p className="mt-4 leading-relaxed text-muted">{study.solution}</p>
        </div>
      </section>

      <section aria-labelledby="highlights-title" className="mt-14">
        <h2 id="highlights-title" className="text-2xl font-semibold tracking-tight">
          Key Engineering Highlights
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {study.highlights.map((item) => (
            <div key={item.title} className="rounded-lg border border-line bg-card p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="tradeoffs-title" className="mt-14">
        <h2 id="tradeoffs-title" className="text-2xl font-semibold tracking-tight">
          Key Decisions &amp; Trade-offs
        </h2>
        <dl className="mt-6 space-y-4">
          {study.tradeoffs.map((item) => (
            <div key={item.decision} className="rounded-lg border border-line bg-card p-6">
              <dt className="font-semibold text-ink">{item.decision}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{item.rationale}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="architecture-title" className="mt-14">
        <h2 id="architecture-title" className="text-2xl font-semibold tracking-tight">
          System Architecture
        </h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-muted marker:text-accent">
          {study.architecture.map((layer) => (
            <li key={layer}>{layer}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tech-title" className="mt-14">
        <h2 id="tech-title" className="text-2xl font-semibold tracking-tight">
          Technologies Used
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {study.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </ul>
      </section>

      {relatedStudies.length > 0 && (
        <section aria-labelledby="related-title" className="mt-16 border-t border-line pt-12">
          <h2 id="related-title" className="text-2xl font-semibold tracking-tight">
            Related Case Studies
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {relatedStudies.map((related) => (
              <Link
                key={related.slug}
                href={`/projects/${related.slug}`}
                className="group flex flex-col rounded-lg border border-line bg-card p-5 transition-colors hover:border-ink"
              >
                <p className="text-xs text-muted">{related.category}</p>
                <h3 className="mt-2 font-semibold tracking-tight group-hover:text-accent">
                  {related.name}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                  {related.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav
        aria-label="Case study footer navigation"
        className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm"
      >
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-medium text-accent hover:underline"
        >
          <ArrowLeft size={15} aria-hidden />
          All case studies
        </Link>
        <Link href="/#contact" className="font-medium text-accent hover:underline">
          Get in touch →
        </Link>
      </nav>
    </article>
  );
}
