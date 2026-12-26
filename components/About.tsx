import { ACHIEVEMENTS, EDUCATION, SITE_CONFIG } from "@/data/portfolio";
import { CheckCircleIcon, GraduationCapIcon } from "./Icons";

export default function About() {

  
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
            About Me
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Building reliable backend &amp; e-commerce systems
          </h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            {SITE_CONFIG.summary}
          </p>

          <div className="mt-6 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 to-sky-50/60 p-5">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                <GraduationCapIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Education
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {EDUCATION.degree}
                </p>
                <p className="mt-0.5 text-sm text-slate-600">
                  {EDUCATION.institution}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
            <h3 className="text-lg font-semibold text-slate-900">
              Key Achievements &amp; Highlights
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-sm text-slate-700"
                >
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
