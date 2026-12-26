"use client";

import { MARQUEE_STACK } from "@/data/portfolio";

export default function TechMarquee() {
  const repeated = [...MARQUEE_STACK, ...MARQUEE_STACK];

  return (
    <section
      aria-label="Technology Stack"
      className="relative overflow-hidden border-y border-white/10 bg-white/[0.02] py-5"
    >
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-lg font-semibold uppercase tracking-widest text-zinc-300">
              {item}
            </span>
            <span className="h-2 w-2 rounded-full bg-lime-300" />
          </div>
        ))}
      </div>
    </section>
  );
}
