import { techStack } from "@/data/resume";

// Brand colours that are too dark to see on the dark theme fall back to the text colour.
function logoColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.08 ? "currentColor" : `#${hex}`;
}

export default function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <section aria-label="Tech stack" className="border-y border-zinc-200 bg-zinc-50 py-6 dark:border-zinc-800 dark:bg-zinc-900/30">
      <div className="marquee relative overflow-hidden">
        <ul className="marquee-track flex w-max gap-3">
          {items.map(({ name, icon }, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= techStack.length}
              className="group flex items-center gap-2.5 whitespace-nowrap rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-accent dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-accent"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="h-5 w-5 shrink-0 transition group-hover:scale-110"
                fill={logoColor(icon.hex)}
              >
                <path d={icon.path} />
              </svg>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
