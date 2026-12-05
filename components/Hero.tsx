import { profile } from "@/data/resume";
import { DownloadIcon, GithubIcon, LinkedinIcon, PinIcon } from "./Icons";

const codeLines = [
  { k: "const", v: " developer = {" },
  { k: "  name:", v: ` "${profile.name}",` },
  { k: "  role:", v: ` "${profile.role}",` },
  { k: "  experience:", v: ` "${profile.experience} years",` },
  { k: "  stack:", v: ` ["MongoDB", "Express",` },
  { k: "", v: `          "React", "Node", "Next"],` },
  { k: "  available:", v: " true," },
  { k: "", v: "};" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-zinc-600 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            Open to new opportunities
          </div>

          <p className="mb-2 text-lg text-zinc-500 dark:text-zinc-400">Hi, I&apos;m</p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-zinc-900 sm:text-6xl md:text-7xl dark:text-white">
            {profile.name}
          </h1>
          <h2 className="mt-4 font-display text-2xl font-semibold text-zinc-700 sm:text-3xl dark:text-zinc-300">
            <span className="relative inline-block">
              <span className="relative z-10">{profile.role}</span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-3 bg-accent/60 dark:bg-accent/40" />
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {profile.summary}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="inline-flex items-center gap-2 text-sm text-zinc-500">
              <PinIcon className="h-4 w-4" /> {profile.location}
            </p>
            <div className="flex items-center gap-2">
              {[
                { href: profile.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
                { href: profile.github, label: "GitHub", Icon: GithubIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.name} on ${label}`}
                  title={label}
                  className="rounded-full border border-zinc-200 p-2 text-zinc-600 transition hover:-translate-y-0.5 hover:border-zinc-900 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-accent dark:hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-zinc-900 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-accent dark:text-black"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-zinc-300 px-6 py-3 font-semibold text-zinc-800 transition hover:-translate-y-0.5 hover:border-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-accent"
            >
              Get in touch
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 font-semibold text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-accent"
            >
              <DownloadIcon className="h-4 w-4" /> Resume
            </a>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-accent/30 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-2xl dark:border-zinc-800">
            <div className="flex items-center gap-2 border-b border-zinc-800 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-3 font-mono text-xs text-zinc-500">developer.js</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-7">
              {codeLines.map((l, i) => (
                <div key={i} className="flex">
                  <span className="mr-5 w-4 select-none text-right text-zinc-600">{i + 1}</span>
                  <span>
                    <span className="text-accent">{l.k}</span>
                    <span className="text-zinc-300">{l.v}</span>
                  </span>
                </div>
              ))}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
