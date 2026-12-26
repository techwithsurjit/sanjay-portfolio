"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#07070a]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime-300 font-display text-sm font-bold text-zinc-950 transition group-hover:rotate-12">
            {SITE_CONFIG.initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-white">
            {SITE_CONFIG.name}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-zinc-400 transition hover:text-lime-300"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full border border-lime-300/40 bg-lime-300/10 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-lime-300 transition hover:bg-lime-300 hover:text-zinc-950"
          >
            Let&apos;s Talk
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setOpen((p) => !p)}
          className="rounded-lg border border-white/10 p-2 text-zinc-200 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-[#0c0c12] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-zinc-300 hover:text-lime-400"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
