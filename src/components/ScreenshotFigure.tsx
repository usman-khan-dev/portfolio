"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Image as ImageIcon, X } from "lucide-react";

export type ScreenshotData = {
  src?: string;
  label?: string;
  alt: string;
  caption: string;
};

export default function ScreenshotFigure({
  shot,
  eager = false,
}: {
  shot: ScreenshotData;
  eager?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const captionId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setOpen(false);
        } else if (event.key === "Tab") {
          event.preventDefault();
          closeBtnRef.current?.focus();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("keydown", handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [open]);

  if (!shot.src) {
    return (
      <figure className="rounded-lg border border-line bg-card p-4">
        <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-md border border-dashed border-line bg-bg px-6 text-center">
          <ImageIcon size={28} className="text-muted" aria-hidden />
          <p className="mt-3 font-medium text-ink">{shot.label ?? "Screenshot placeholder"}</p>
          <p className="mt-1 max-w-md text-sm text-muted">{shot.alt}</p>
        </div>
        <figcaption className="mt-3 text-sm text-muted">{shot.caption}</figcaption>
      </figure>
    );
  }

  return (
    <figure className="rounded-lg border border-line bg-card p-4">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="block w-full cursor-zoom-in rounded-md text-left"
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={1200}
          height={720}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          unoptimized
          className="h-auto w-full rounded-md border border-line"
        />
      </button>
      <p className="mt-2 text-xs text-muted">Click to enlarge</p>
      <figcaption className="mt-2 text-sm text-muted">{shot.caption}</figcaption>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={captionId}
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-6"
          >
            <div className="flex max-h-[92vh] w-full max-w-6xl flex-col rounded-lg border border-line bg-card p-3 shadow-2xl sm:p-4">
              <div className="mb-3 flex justify-end">
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close enlarged screenshot"
                  className="inline-flex items-center gap-1.5 rounded-md border border-line bg-bg px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  <X size={16} aria-hidden />
                  Close
                </button>
              </div>
              <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1600}
                  height={1000}
                  unoptimized
                  className="max-h-[72vh] h-auto w-auto max-w-full rounded-md border border-line object-contain"
                />
              </div>
              <p id={captionId} className="mt-3 text-center text-sm text-muted">
                {shot.caption}
              </p>
            </div>
          </div>,
          document.body
        )}
    </figure>
  );
}
