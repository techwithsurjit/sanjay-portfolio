"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-14 md:pb-28 md:pt-20">
      {/* Ambient glowing orbs */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[340px] w-[340px] rounded-full bg-lime-300/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-lime-300" />
            {SITE_CONFIG.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="block text-white">Crafting Scalable</span>
            <span className="text-gradient block">Web Experiences.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            I&apos;m <strong className="font-semibold text-white">{SITE_CONFIG.name}</strong> —{" "}
            {SITE_CONFIG.title}. {SITE_CONFIG.shortIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-lime-300 px-7 py-3.5 text-sm font-bold text-zinc-950 transition hover:bg-white"
            >
              Explore Work
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={SITE_CONFIG.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-lime-300/50 hover:text-lime-300"
            >
              <Download className="h-4 w-4" />
              Resume PDF
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-9 flex flex-wrap items-center gap-6 text-sm text-zinc-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-lime-300" />
              {SITE_CONFIG.location}
            </span>
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-300 hover:text-lime-300"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-300 hover:text-lime-300"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition hover:border-lime-300 hover:text-lime-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="relative flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[340px]">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-indigo-600/30 via-transparent to-lime-300/25 blur-2xl" />
            <div className="glass-card relative overflow-hidden rounded-[2rem] p-2.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-zinc-900">
                <Image
                  src={SITE_CONFIG.photoPath}
                  alt={SITE_CONFIG.name}
                  fill
                  sizes="(max-width: 768px) 300px, 340px"
                  priority
                  className="object-cover object-top grayscale-[15%] transition duration-500 hover:grayscale-0 hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="glass-card absolute -bottom-5 -left-5 rounded-2xl px-5 py-3">
              <p className="font-display text-2xl font-bold text-lime-300">7+ Yrs</p>
              <p className="text-[11px] uppercase tracking-wider text-zinc-400">Experience</p>
            </div>

            <div className="glass-card absolute -right-4 top-8 rounded-2xl px-4 py-2.5">
              <p className="font-display text-lg font-bold text-white">50+</p>
              <p className="text-[11px] uppercase tracking-wider text-zinc-400">Projects</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
