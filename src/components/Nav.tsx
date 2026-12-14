"use client";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/#approach", label: "Approach" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#open-source", label: "Open source" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-semibold tracking-tight">{name}</Link>
        <ul className="hidden gap-7 text-sm text-muted md:flex">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} className="transition-colors hover:text-ink">{l.label}</Link></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
        <ThemeToggle />
        <button type="button" className="md:hidden" aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="block py-3 text-muted">{l.label}</Link></li>
          ))}
        </ul>
      )}
    </header>
  );
}
