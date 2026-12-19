import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Code } from "lucide-react";
import type { Project } from "@/lib/schema";
import Tag from "./Tag";

export default function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const { name, category, status, summary, contribution, tech, links, placeholder, caseStudy, slug, image } = project;
  const thumbnail = image ? (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-bg">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        loading="lazy"
        unoptimized={image.src.endsWith(".svg")}
        className="object-cover object-top"
      />
    </div>
  ) : null;
  return (
    <article className={`flex flex-col rounded-lg border border-line bg-card p-6 md:p-8 ${large ? "md:col-span-2" : ""}`}>
      {thumbnail &&
        (caseStudy ? (
          <Link
            href={`/projects/${slug}`}
            className="mb-5 block rounded-md transition-opacity hover:opacity-95"
          >
            {thumbnail}
          </Link>
        ) : (
          <div className="mb-5">{thumbnail}</div>
        ))}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted">{category}</p>
        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">{status}</span>
      </div>
      <h3 className={`mt-2 font-semibold tracking-tight ${large ? "text-3xl" : "text-xl"}`}>{name}</h3>
      <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed">{summary}</p>
      <p className="mt-3 max-w-2xl text-muted"><span className="font-medium text-ink">My contribution: </span>{contribution}</p>
      {tech.length > 0 && <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">{tech.map((t) => <Tag key={t}>{t}</Tag>)}</ul>}
      {placeholder && <p className="mt-5 border-l-2 border-dashed border-muted pl-3 text-sm text-muted">Placeholder: details to be confirmed by the owner.</p>}
      <div className="mt-auto flex flex-wrap gap-5 pt-6 text-sm font-medium text-accent">
        {links.live && <a href={links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline"><ExternalLink size={15} aria-hidden />Visit site</a>}
        {links.repo && <a href={links.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline"><Code size={15} aria-hidden />Source code</a>}
        {caseStudy && (
          <Link href={`/projects/${slug}`} className="hover:underline">
            Read {name} case study
          </Link>
        )}
      </div>
    </article>
  );
}
