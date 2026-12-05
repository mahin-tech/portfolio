import { skillGroups } from "@/data/resume";
import { DatabaseIcon, LayoutIcon, ServerIcon, ToolIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons = { server: ServerIcon, layout: LayoutIcon, database: DatabaseIcon, tool: ToolIcon };

export default function Skills() {
  return (
    <section id="skills" className="bg-zinc-50 dark:bg-zinc-900/30">
      <div className="section">
        <SectionHeading
          eyebrow="Expertise"
          title="Skills & technologies"
          subtitle="The tools I use daily to design, build, and ship production-grade applications."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon];
            return (
              <Reveal key={g.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="mb-5 inline-flex rounded-xl bg-accent/15 p-3 text-amber-600 dark:text-accent">
                    <Icon />
                  </div>
                  <h3 className="mb-4 font-display text-xl font-semibold text-zinc-900 dark:text-white">{g.title}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
