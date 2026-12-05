import { education } from "@/data/resume";
import { CapIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading eyebrow="Background" title="Education" />
      <div className="grid gap-5 sm:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={(i % 2) * 80}>
            <div className="flex h-full gap-4 rounded-2xl border border-zinc-200 p-6 transition hover:border-accent dark:border-zinc-800 dark:hover:border-accent">
              <div className="h-fit rounded-xl bg-accent/15 p-3 text-amber-600 dark:text-accent">
                <CapIcon />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">{e.degree}</h3>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">{e.institution}</p>
                <p className="mt-3 inline-block rounded-full bg-zinc-100 px-3 py-1 font-mono text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                  {e.detail}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
