"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export default function Projects() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-white/5 px-5 py-24"
    >
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
            03 / Selected Work
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Live Projects ({PROJECTS.length})
          </h2>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter projects..."
            className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-lime-300/60"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, idx) => (
          <motion.a
            key={project.url}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
            whileHover={{ y: -6 }}
            className="glass-card group flex flex-col justify-between rounded-3xl p-6 transition"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-zinc-500">
                  {project.id}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-lime-300">
                  {project.category}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-white transition group-hover:text-lime-300">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-indigo-300">
                {project.domain}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {project.note}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold uppercase tracking-wider text-zinc-300 group-hover:text-lime-300">
              <span>Visit Live Site</span>
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
