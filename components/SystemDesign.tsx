import type { SystemDesign as Design } from "@/data/resume";

const heading = "mt-8 font-display text-lg font-semibold text-zinc-900 dark:text-white";
const sub = "text-xs font-semibold uppercase tracking-wide text-zinc-500";

export default function SystemDesign({ design }: { design: Design }) {
  return (
    <section aria-label="System design">
      <h4 className={heading}>System design</h4>

      {/* Architecture: layers top to bottom, labelled connectors between them */}
      <p className={`mt-4 ${sub}`}>Architecture</p>
      <ol className="mt-3">
        {design.layers.map((layer, i) => (
          <li key={layer.name}>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="font-semibold text-zinc-900 dark:text-white">{layer.name}</span>
                <span className="text-xs font-medium text-amber-600 dark:text-accent">{layer.tech}</span>
              </div>
              <ul className="mt-2 space-y-1">
                {layer.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                    {p}
                  </li>
                ))}
              </ul>
              {layer.store && (
                <div className="mt-3 rounded-lg border border-dashed border-zinc-300 px-3 py-2 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                  <span className="font-semibold text-zinc-800 dark:text-zinc-200">Data store ⇄ </span>
                  {layer.store}
                </div>
              )}
            </div>
            {design.links[i] && (
              <div className="flex items-center gap-3 py-1.5 pl-6" aria-hidden="true">
                <span className="text-lg leading-none text-accent">⇅</span>
                <span className="text-xs text-zinc-500">{design.links[i]}</span>
              </div>
            )}
          </li>
        ))}
      </ol>

      {/* Data flows */}
      <p className={`mt-6 ${sub}`}>Key data flows</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {design.flows.map((flow) => (
          <div key={flow.title} className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
            <p className="text-sm font-semibold text-zinc-900 dark:text-white">{flow.title}</p>
            <ol className="mt-2 space-y-1.5">
              {flow.steps.map((s, n) => (
                <li key={s} className="flex gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/20 text-[10px] font-bold text-amber-700 dark:text-accent">
                    {n + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      {/* Design decisions */}
      <p className={`mt-6 ${sub}`}>Design decisions</p>
      <ul className="mt-3 space-y-2">
        {design.decisions.map((d) => (
          <li key={d} className="flex gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {d}
          </li>
        ))}
      </ul>
    </section>
  );
}
