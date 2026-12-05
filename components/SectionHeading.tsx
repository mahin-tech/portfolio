import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-accent">
        <span className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl md:text-5xl dark:text-white">
        {title}
      </h2>
      {subtitle && <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">{subtitle}</p>}
    </Reveal>
  );
}
