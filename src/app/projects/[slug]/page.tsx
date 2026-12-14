import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Code, ExternalLink, Image as ImageIcon } from "lucide-react";
import { caseStudies } from "@/lib/content";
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

  return {
    title: study.seo.title,
    description: study.seo.description,
    alternates: { canonical: `/projects/${study.slug}` },
    openGraph: {
      title: study.seo.title,
      description: study.seo.description,
      type: "article",
    },
  };
}

function CaseStudyFallback() {
  return (
    <div className="mt-8 animate-pulse space-y-8" aria-busy="true" aria-label="Loading case study">
      <div className="border-b border-line pb-10">
        <div className="h-4 w-48 rounded bg-line" />
        <div className="mt-4 h-10 w-72 rounded bg-line" />
        <div className="mt-5 h-6 w-full max-w-2xl rounded bg-line" />
        <div className="mt-2 h-6 w-4/5 max-w-xl rounded bg-line" />
      </div>
      <div className="aspect-[16/10] w-full rounded-lg border border-line bg-card" />
    </div>
  );
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  return (
    <>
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
          {study.screenshots.map((shot) => (
            <figure key={shot.src ?? shot.label ?? shot.caption} className="rounded-lg border border-line bg-card p-4">
              {shot.src ? (
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1200}
                  height={720}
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

      <nav
        aria-label="Case study footer navigation"
        className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8 text-sm"
      >
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-medium text-accent hover:underline"
        >
          <ArrowLeft size={15} aria-hidden />
          All projects
        </Link>
        <Link href="/#contact" className="font-medium text-accent hover:underline">
          Get in touch →
        </Link>
      </nav>
    </>
  );
}

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <article className="mx-auto max-w-4xl px-5 pb-24 pt-12 md:pt-20">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={15} aria-hidden />
        Back to projects
      </Link>
      <Suspense fallback={<CaseStudyFallback />}>
        <CaseStudyContent params={params} />
      </Suspense>
    </article>
  );
}
