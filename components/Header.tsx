"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { nav, profile } from "@/lib/data";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded focus:bg-ink focus:px-3 focus:py-1.5 focus:text-sm focus:text-paper">
        Skip to content
      </a>
      <div className="mx-auto flex h-14 max-w-content items-center justify-between px-6">
        <a href="#home" className="text-[15px] font-semibold tracking-tight">{profile.name}</a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[14px] text-muted transition-colors hover:text-ink">{n.label}</a>
          ))}
            <a
              href="https://drive.google.com/file/d/1RQ3PKhlH4JePdz9C4lRoIWKMHyAAOry3/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-white px-3 py-1.5 text-[14px] font-medium transition-colors hover:border-ink/30"
            >
              <Download size={14} aria-hidden />
              Resume
            </a>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-paper md:hidden">
          <ul className="mx-auto max-w-content px-6 py-2">
            {nav.map((n) => (
              <li key={n.href} className="border-b border-line last:border-0">
                <a href={n.href} onClick={() => setOpen(false)} className="block py-3 text-[16px]">{n.label}</a>
              </li>
            ))}
            <li className="py-3">
              <a href={profile.resume} download className="inline-flex items-center gap-2 text-[16px] font-medium text-accent">
                <Download size={16} aria-hidden /> Download resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
