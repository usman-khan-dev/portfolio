import Link from "next/link";
import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted">
        <p>© {profile.name}</p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <Link href="/projects" className="hover:text-ink">
            Case studies
          </Link>
          <span aria-hidden>·</span>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            GitHub
          </a>
          {profile.social.linkedin && (
            <>
              <span aria-hidden>·</span>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                LinkedIn
              </a>
            </>
          )}
          {profile.social.x && (
            <>
              <span aria-hidden>·</span>
              <a
                href={profile.social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                X
              </a>
            </>
          )}
          <span aria-hidden>·</span>
          <a href={`mailto:${profile.email}`} className="hover:text-ink">
            Email
          </a>
        </p>
      </div>
    </footer>
  );
}
