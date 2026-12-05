import { profile } from "@/data/resume";
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <a href="#top" className="font-display text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {profile.firstName}
            <span className="text-accent">.</span>
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-500">
            {profile.role} building scalable, secure web applications with MongoDB, Express, React and Node.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-accent">Quick links</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-amber-600 dark:text-accent">Get in touch</h3>
          <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition hover:text-zinc-900 dark:hover:text-accent">
                <MailIcon className="h-4 w-4" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phoneHref}`} className="inline-flex items-center gap-2 transition hover:text-zinc-900 dark:hover:text-accent">
                <PhoneIcon className="h-4 w-4" /> {profile.phone}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <PinIcon className="h-4 w-4" /> {profile.location}
            </li>
          </ul>
          <div className="mt-5 flex gap-2">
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
                className="rounded-full border border-zinc-200 p-2 text-zinc-600 transition hover:border-zinc-900 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-accent dark:hover:text-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-zinc-500 sm:px-8">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a href="#top" className="transition hover:text-zinc-900 dark:hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
