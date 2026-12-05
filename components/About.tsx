import { profile, stats } from "@/data/resume";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeading eyebrow="About me" title="Building the backbone of modern web apps" />
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal className="space-y-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          <p className="text-zinc-800 dark:text-zinc-200">{profile.summary}</p>
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80}>
              <div className="group h-full rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition hover:-translate-y-1 hover:border-accent dark:border-zinc-800 dark:bg-zinc-900/50">
                <p className="font-display text-4xl font-bold text-zinc-900 transition group-hover:text-amber-500 md:text-5xl dark:text-white dark:group-hover:text-accent">
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-zinc-500">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
