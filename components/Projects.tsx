"use client";

import { useEffect, useMemo, useState } from "react";
import { projects, type Project } from "@/data/resume";
import { ArrowIcon, CloseIcon, UsersIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SystemDesign from "./SystemDesign";

const filters = ["All", "MongoDB", "PostgreSQL", "Next.js", "Payments"] as const;
type Filter = (typeof filters)[number];

const matches = (p: Project, f: Filter) => {
  if (f === "All") return true;
  if (f === "MongoDB" || f === "PostgreSQL") return p.database === f;
  if (f === "Next.js") return p.frontend.includes("Next");
  return p.tags.some((t) => ["Stripe", "Braintree", "Smart Contracts"].includes(t));
};

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const list = useMemo(() => projects.filter((p) => matches(p, filter)), [filter]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <section id="projects" className="bg-zinc-50 dark:bg-zinc-900/30">
      <div className="section">
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured projects"
          subtitle="A selection of production applications I've helped build — click any card for details."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                filter === f
                  ? "bg-zinc-900 text-white dark:bg-accent dark:text-black"
                  : "border border-zinc-200 text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 80}>
              <div
                role="button"
                tabIndex={0}
                aria-label={`${p.name}: view details`}
                onClick={() => setSelected(p)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(p);
                  }
                }}
                className="group flex cursor-pointer h-full w-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-accent hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-accent"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-zinc-400">
                      {String(projects.indexOf(p) + 1).padStart(2, "0")}
                    </span>
                    {p.liveUrl && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 px-2 py-0.5 text-[11px] font-semibold text-green-600 dark:text-green-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-500" /> Live
                      </span>
                    )}
                  </span>
                  <span className="rounded-full bg-zinc-100 p-2 text-zinc-500 transition group-hover:rotate-45 group-hover:bg-accent group-hover:text-black dark:bg-zinc-900">
                    <ArrowIcon />
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">{p.name}</h3>
                <p className="mt-1 text-sm font-medium text-amber-600 dark:text-accent">{p.tagline}</p>
                <div className="mt-4 flex-1">
                  <p className="line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{p.description}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 4).map((t) => (
                    <span key={t} className="rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                      {t}
                    </span>
                  ))}
                </div>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                    className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition hover:bg-accent-dark"
                  >
                    Visit live site <ArrowIcon />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.name}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-zinc-200 bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-3xl font-bold text-zinc-900 dark:text-white">{selected.name}</h3>
                <p className="mt-1 font-medium text-amber-600 dark:text-accent">{selected.tagline}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <CloseIcon />
              </button>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                selected.teamSize
                  ? ["Team", `${selected.teamSize} people`]
                  : ["Role", selected.role ?? "Developer"],
                ["Backend", selected.backend],
                ["Frontend", selected.frontend],
                ["Database", selected.database],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-zinc-100 p-3 dark:bg-zinc-900">
                  <dt className="flex items-center gap-1 text-xs uppercase tracking-wide text-zinc-500">
                    {k === "Team" && <UsersIcon className="h-3 w-3" />}
                    {k}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-zinc-900 dark:text-white">{v}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 leading-relaxed text-zinc-600 dark:text-zinc-400">{selected.description}</p>

            <h4 className="mt-6 font-display text-lg font-semibold text-zinc-900 dark:text-white">
              My role & responsibilities
            </h4>
            <ul className="mt-3 space-y-2">
              {selected.responsibilities.map((r) => (
                <li key={r} className="flex gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {r}
                </li>
              ))}
            </ul>

            {selected.systemDesign && <SystemDesign design={selected.systemDesign} />}

            <div className="mt-6 flex flex-wrap gap-1.5">
              {selected.tags.map((t) => (
                <span key={t} className="rounded-md border border-zinc-200 px-2 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
                  {t}
                </span>
              ))}
            </div>

            {selected.liveUrl && (
              <a
                href={selected.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-semibold text-black transition hover:bg-accent-dark"
              >
                Visit live site <ArrowIcon />
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
