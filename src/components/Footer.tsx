import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted">
        <p>© {profile.name}</p>
        <p><a href={profile.social.github} className="hover:text-ink">GitHub</a> · <a href={`mailto:${profile.email}`} className="hover:text-ink">Email</a></p>
      </div>
    </footer>
  );
}
