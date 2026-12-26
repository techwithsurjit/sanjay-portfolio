"use client";

import { motion } from "framer-motion";
import { EXPERIENCES } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-white/5 px-5 py-24"
    >
      <div className="mb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
          02 / Career Timeline
        </p>
        <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Experience
        </h2>
      </div>

      <div className="space-y-5">
        {EXPERIENCES.map((exp, idx) => (
          <motion.article
            key={`${exp.company}-${exp.period}`}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.04 }}
            className="glass-card group grid gap-6 rounded-3xl p-6 transition hover:bg-white/[0.04] md:grid-cols-12 md:p-8"
          >
            <div className="md:col-span-4">
              <span className="inline-block rounded-full border border-lime-300/30 bg-lime-300/10 px-3 py-1 text-xs font-semibold text-lime-300">
                {exp.period}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-white group-hover:text-lime-300 transition">
                {exp.company}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{exp.location}</p>
            </div>

            <div className="md:col-span-8">
              <p className="text-base font-semibold text-indigo-300">{exp.role}</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                {exp.responsibilities.map((pt) => (
                  <li key={pt} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-300/80" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
