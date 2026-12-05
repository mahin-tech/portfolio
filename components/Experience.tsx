import { duration, experience, profile } from "@/data/resume";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeading
        eyebrow="Career"
        title="Work experience"
        subtitle={`${profile.experience} years building production web apps across ${experience.length} companies.`}
      />
      <ol className="relative ml-3 border-l-2 border-zinc-200 dark:border-zinc-800">
        {experience.map((job, i) => (
          <li key={job.company} className="mb-10 ml-8 last:mb-0">
            <span
              className={`absolute -left-[9px] mt-2 h-4 w-4 rounded-full border-4 border-white dark:border-zinc-950 ${
                job.current ? "bg-accent ring-4 ring-accent/30" : "bg-zinc-300 dark:bg-zinc-700"
              }`}
            />
            <Reveal delay={i * 80}>
              <div className="rounded-2xl border border-zinc-200 p-6 transition hover:border-accent hover:shadow-lg dark:border-zinc-800 dark:hover:border-accent">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-white">{job.company}</h3>
                    <p className="mt-1 font-medium text-amber-600 dark:text-accent">{job.role}</p>
                  </div>
                  <div className="flex flex-col items-start gap-1.5 sm:items-end">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-sm ${
                        job.current
                          ? "bg-accent text-black"
                          : "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                      }`}
                    >
                      {job.start} — {job.end}
                    </span>
                    <span className="text-xs text-zinc-500">{duration(job.start, job.end)}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
