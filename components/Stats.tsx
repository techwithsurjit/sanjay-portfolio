import { HIGHLIGHT_STATS } from "@/data/portfolio";

export default function Stats() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {HIGHLIGHT_STATS.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-card"
          >
            <p className="text-3xl font-bold tracking-tight text-indigo-600 sm:text-4xl">
              {item.value}
            </p>
            <p className="mt-1.5 text-sm font-medium text-slate-600">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
