"use client";
import { Moon, Sun } from "lucide-react";

// Theme lives on <html data-theme>. An inline script in layout.tsx sets it before first paint.
export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage unavailable: theme still applies for this visit */ }
  }
  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark mode" className="rounded-md p-2 text-muted hover:text-ink">
      <Moon size={18} className="dark:hidden" aria-hidden />
      <Sun size={18} className="hidden dark:block" aria-hidden />
    </button>
  );
}
