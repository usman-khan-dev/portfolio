import Link from "next/link";
import { Download, Code, Link2, Mail, ArrowRight } from "lucide-react";
import { profile, projects, experience, education, skills, openSource, approach } from "@/lib/content";
import { serializeJsonLd, siteUrl } from "@/lib/seo";
import Fade from "@/components/Fade";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";

const btn = "inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-colors";

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/#profilepage`,
  url: siteUrl,
  name: profile.seo.title,
    dateModified: `${profile.updatedAt}T00:00:00Z`,
  inLanguage: "en",
  isPartOf: { "@id": `${siteUrl}/#website` },
  mainEntity: { "@id": `${siteUrl}/#person` },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(profilePageJsonLd) }}
      />

      <section className="mx-auto max-w-5xl px-5 pb-16 pt-16 md:pb-24 md:pt-28">
        <p className="mb-6 text-muted">
          {profile.name}, {profile.title}
        </p>
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
          {profile.headline}
        </h1>
        <Fade delay={0.08}>
          <p className="mt-8 max-w-2xl font-serif text-xl leading-relaxed text-muted">{profile.intro}</p>
          <p className="mt-4 text-sm text-muted">
            {profile.founderNote}. {profile.education}.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className={`${btn} bg-ink text-bg hover:bg-accent`}>
              View projects
            </a>
            <a href="#contact" className={`${btn} border border-ink hover:bg-ink hover:text-bg`}>
              Contact me
            </a>
            {profile.cvUrl && (
              <a href={profile.cvUrl} download="Muhammad-Usman-CV.pdf" className={`${btn} border border-line hover:border-ink`}>
                <Download size={16} aria-hidden />
                Download CV
              </a>
            )}
          </div>
          <p className="mt-5 max-w-2xl text-sm text-muted">{profile.availability}</p>
        </Fade>
      </section>

      <div className="mx-auto max-w-5xl px-5">
        <ul
          aria-label="Engineering proof points"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-line py-4 text-xs text-muted sm:text-sm"
        >
          <li>2+ years production engineering</li>
          <li>7 shipped case studies</li>
          <li>Ronaq Store live in production</li>
          <li>2,500+ automated unit, E2E &amp; RLS tests</li>
          <li>Open-source contributor (CopilotKit)</li>
        </ul>
      </div>

      <Section id="projects" title="Selected projects">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} large={p.featured} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            Browse all case studies
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      </Section>

      <Section id="approach" title="Engineering approach">
        <div className="grid gap-6 md:grid-cols-2">
          {approach.map((item, idx) => (
            <article
              key={item.title}
              className={`rounded-lg border border-line bg-card p-6 ${idx === approach.length - 1 && approach.length % 2 === 1 ? "md:col-span-2" : ""}`}
            >
              <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.summary}</p>
              <p className="mt-3 text-sm text-muted">
                <span className="font-medium text-ink">In practice: </span>
                {item.evidence}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="space-y-10 border-l border-line pl-6">
          {experience.map((e) => (
            <li key={e.role + e.organization}>
              <h3 className="text-lg font-semibold">
                {e.role}, {e.organization}
              </h3>
              <p className="text-sm text-muted">
                {e.period}
                {e.placeholder && " (placeholder)"}
              </p>
              <ul className="mt-3 max-w-2xl list-disc space-y-2 pl-5 text-muted marker:text-accent">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="education" title="Education">
        <ol className="space-y-8 border-l border-line pl-6">
          {education.map((ed) => (
            <li key={ed.qualification + ed.institution}>
              <h3 className="text-lg font-semibold">
                {ed.qualification}, {ed.institution}
              </h3>
              <p className="text-sm text-muted">{ed.period}</p>
              <p className="mt-2 max-w-2xl text-muted">{ed.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" title="Technical capabilities">
        <dl className="grid gap-8 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="mb-3 font-semibold">{s.group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-muted">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="open-source" title="Open source">
        <article className="max-w-2xl rounded-lg border border-line bg-card p-6">
          <p className="text-sm text-muted">
            {openSource.project} · Pull request #{openSource.number} · {openSource.status}
          </p>
          <h3 className="mt-2 font-semibold">{openSource.title}</h3>
          <p className="mt-3 text-muted">{openSource.summary}</p>
          <a
            href={openSource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
          >
            View pull request on GitHub
          </a>
        </article>
      </Section>

      <Section id="contact" title="Let’s talk">
        <p className="max-w-xl font-serif text-xl leading-relaxed text-muted">
          I’m open to software engineering roles and to building products for clients. The quickest way to reach me is email.
        </p>
        <p className="mt-3 max-w-xl text-sm text-muted">{profile.availability}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className={`${btn} bg-ink text-bg hover:bg-accent`}>
            <Mail size={16} aria-hidden />
            {profile.email}
          </a>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} border border-line hover:border-ink`}
          >
            <Code size={16} aria-hidden />
            GitHub
          </a>
          {profile.social.linkedin && (
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} border border-line hover:border-ink`}
            >
              <Link2 size={16} aria-hidden />
              LinkedIn
            </a>
          )}
          {profile.social.x && (
            <a
              href={profile.social.x}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btn} border border-line hover:border-ink`}
            >
              <Link2 size={16} aria-hidden />
              X
            </a>
          )}
        </div>
      </Section>
    </>
  );
}
