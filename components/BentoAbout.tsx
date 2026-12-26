"use client";

import { motion } from "framer-motion";
import { CheckCircle2, GraduationCap, Sparkles } from "lucide-react";
import {
  ACHIEVEMENTS,
  EDUCATION,
  HIGHLIGHT_STATS,
  SITE_CONFIG,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function BentoAbout() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
            01 / Overview
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Engineering &amp; Craft
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-400">
          Focused on backend performance, clean WordPress architecture, and reliable payment integrations.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid gap-5 md:grid-cols-12">
        {/* Bio Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-7 md:col-span-7"
        >
          <Sparkles className="h-5 w-5 text-lime-300" />
          <h3 className="mt-4 font-display text-2xl font-semibold text-white">
            Building business-ready digital systems
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {SITE_CONFIG.summary}
          </p>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {HIGHLIGHT_STATS.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                <p className="font-display text-2xl font-bold text-lime-300">{stat.value}</p>
                <p className="mt-1 text-xs text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="glass-card rounded-3xl p-7 md:col-span-5"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
            Highlights
          </p>
          <ul className="mt-5 space-y-3">
            {ACHIEVEMENTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Skills Bento */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-7 md:col-span-8"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-lime-300">
            Technical Arsenal
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  {group.category}
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200 transition hover:border-lime-300/60 hover:text-lime-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="glass-card flex flex-col justify-between rounded-3xl bg-gradient-to-br from-indigo-600/20 via-transparent to-lime-300/10 p-7 md:col-span-4"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-lime-300">
            <GraduationCap className="h-6 w-6" />
          </span>
          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              Education
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-white">
              {EDUCATION.degree}
            </h3>
            <p className="mt-1 text-sm text-zinc-400">{EDUCATION.institution}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
