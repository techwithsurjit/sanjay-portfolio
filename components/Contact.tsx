"use client";

import { FormEvent, useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry from ${name.trim() || "Client"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl scroll-mt-20 border-t border-white/5 px-5 py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
            04 / Contact
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Have an idea? <br />
            <span className="text-gradient">Let&apos;s build it.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Available for senior PHP/Laravel engineering roles, custom WordPress/WooCommerce builds, and API integrations.
          </p>

          <div className="mt-8 space-y-3">
            <div className="glass-card flex items-center justify-between rounded-2xl p-4">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-lime-300" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="truncate text-sm font-medium text-white hover:text-lime-300"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="ml-2 inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300 hover:border-lime-300 hover:text-lime-300"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <a
              href={SITE_CONFIG.phoneHref}
              className="glass-card flex items-center gap-3 rounded-2xl p-4 text-sm font-medium text-white hover:text-lime-300"
            >
              <Phone className="h-4 w-4 text-lime-300" />
              {SITE_CONFIG.phone}
            </a>

            <div className="flex gap-3 pt-2">
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-sm font-medium text-zinc-200 hover:text-lime-300"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-sm font-medium text-zinc-200 hover:text-lime-300"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass-card rounded-3xl p-7 lg:col-span-7 sm:p-9"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="text-xs font-medium text-zinc-400">
                Name
              </label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-lime-300/60"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-xs font-medium text-zinc-400">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-lime-300/60"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="message" className="text-xs font-medium text-zinc-400">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project..."
              className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none focus:border-lime-300/60"
            />
          </div>

          <button
            type="submit"
            className="mt-6 rounded-full bg-lime-300 px-8 py-3.5 text-sm font-bold text-zinc-950 transition hover:bg-white"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
