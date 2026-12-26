import { SITE_CONFIG } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-5 py-8 text-xs text-zinc-500">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}.</p>
        <a href="#top" className="font-medium text-zinc-400 transition hover:text-lime-300">
          Back to top &uarr;
        </a>
      </div>
    </footer>
  );
}
