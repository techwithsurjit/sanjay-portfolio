import { SKILL_GROUPS } from "@/data/portfolio";

const ACCENT_STYLES = [
  "bg-indigo-50 text-indigo-700 border-indigo-100",
  "bg-sky-50 text-sky-700 border-sky-100",
  "bg-teal-50 text-teal-700 border-teal-100",
  "bg-slate-100 text-slate-700 border-slate-200",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-y border-slate-200/70 bg-white py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
            Technical Stack
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 text-slate-600">
            Backend frameworks, CMS ecosystems, databases, APIs, and payment gateways used in production projects.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 transition hover:border-indigo-200 hover:bg-white hover:shadow-card"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {group.category}
              </h3>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${
                      ACCENT_STYLES[index % ACCENT_STYLES.length]
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
