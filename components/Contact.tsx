"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/resume";
import { CloseIcon, GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";
import Reveal from "./Reveal";

type Form = { name: string; email: string; phone: string; subject: string; message: string };
type Errors = Partial<Record<keyof Form, string>>;

const empty: Form = { name: "", email: "", phone: "", subject: "", message: "" };

function validate(f: Form): Errors {
  const e: Errors = {};
  const name = f.name.trim();
  if (!name) e.name = "Please enter your name.";
  else if (!/^[A-Za-z\s.'-]{2,50}$/.test(name)) e.name = "Use 2–50 letters only.";
  if (!f.email.trim()) e.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.phone && !/^[6-9]\d{9}$/.test(f.phone)) e.phone = "Enter a valid 10-digit mobile number.";
  if (f.subject.length > 100) e.subject = "Keep the subject under 100 characters.";
  if (!f.message.trim()) e.message = "Please write a message.";
  else if (f.message.length > 1000) e.message = "Keep the message under 1000 characters.";
  return e;
}

type Draft = { subject: string; body: string };

const enc = encodeURIComponent;
const providers = [
  {
    name: "Gmail",
    url: (d: Draft) =>
      `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${enc(d.subject)}&body=${enc(d.body)}`,
  },
  {
    name: "Outlook",
    url: (d: Draft) =>
      `https://outlook.live.com/mail/0/deeplink/compose?to=${profile.email}&subject=${enc(d.subject)}&body=${enc(d.body)}`,
  },
  {
    name: "Yahoo Mail",
    url: (d: Draft) =>
      `https://compose.mail.yahoo.com/?to=${profile.email}&subject=${enc(d.subject)}&body=${enc(d.body)}`,
  },
  {
    name: "Default mail app",
    url: (d: Draft) => `mailto:${profile.email}?subject=${enc(d.subject)}&body=${enc(d.body)}`,
  },
];

const info = [
  { icon: MailIcon, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: PhoneIcon, label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
  { icon: PinIcon, label: "Location", value: profile.location },
  { icon: LinkedinIcon, label: "LinkedIn", value: "mahin-prajapati", href: profile.linkedin },
  { icon: GithubIcon, label: "GitHub", value: "mahin-tech", href: profile.github },
];

const inputCls =
  "w-full rounded-xl border bg-zinc-900/60 px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30";

export default function Contact() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<Draft | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!draft) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDraft(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [draft]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const v = name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setForm((f) => ({ ...f, [name]: v }));
    if (errors[name as keyof Form]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validate(form);
    setErrors(er);
    if (Object.keys(er).length) return;
    setDraft({
      subject: form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`,
      body: [
        `Hi ${profile.firstName},`,
        "",
        form.message.trim(),
        "",
        "—",
        form.name.trim(),
        form.email.trim(),
        ...(form.phone ? [`+91 ${form.phone}`] : []),
      ].join("\n"),
    });
  };

  const openWith = (url: string, sameTab: boolean) => {
    if (sameTab) window.location.href = url;
    else window.open(url, "_blank", "noopener,noreferrer");
    setDraft(null);
    setForm(empty);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const field = (name: keyof Form) => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    onChange,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className: `${inputCls} ${errors[name] ? "border-red-500/70" : "border-zinc-800"}`,
  });

  const err = (name: keyof Form) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="mt-1.5 text-xs text-red-400">
        {errors[name]}
      </p>
    );

  const label = (name: keyof Form, text: string, required = false) => (
    <label htmlFor={`contact-${name}`} className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-zinc-400">
      {text} {required && <span className="text-accent">*</span>}
    </label>
  );

  return (
    <section id="contact" className="section">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-zinc-950 px-6 py-14 sm:px-12 md:py-20">
          <div className="grid-bg pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/30 blur-[100px]" />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">Contact</p>
              <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">Let&apos;s build something great</h2>
              <p className="mt-4 max-w-md text-zinc-400">
                Have a project in mind or an opportunity to discuss? Send me a message and I&apos;ll get back to you.
              </p>

              <div className="mt-10 space-y-3">
                {info.map(({ icon: Icon, label: l, value, href }) => {
                  const inner = (
                    <>
                      <span className="rounded-xl bg-accent/15 p-3 text-accent">
                        <Icon />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-wide text-zinc-500">{l}</span>
                        <span className="block break-words text-sm font-medium text-zinc-200">{value}</span>
                      </span>
                    </>
                  );
                  const cls =
                    "flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 transition hover:border-accent";
                  const external = href?.startsWith("http");
                  return href ? (
                    <a
                      key={l}
                      href={href}
                      className={cls}
                      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div key={l} className={cls}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>

            <form
              noValidate
              onSubmit={onSubmit}
              className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-6 backdrop-blur sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  {label("name", "Name", true)}
                  <input {...field("name")} autoComplete="name" placeholder="Your name" />
                  {err("name")}
                </div>
                <div>
                  {label("email", "Email", true)}
                  <input {...field("email")} type="email" autoComplete="email" placeholder="you@example.com" />
                  {err("email")}
                </div>
                <div>
                  {label("phone", "Phone")}
                  <input {...field("phone")} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile" />
                  {err("phone")}
                </div>
                <div>
                  {label("subject", "Subject")}
                  <input {...field("subject")} placeholder="Project, job, collaboration…" />
                  {err("subject")}
                </div>
              </div>
              <div>
                {label("message", "Message", true)}
                <textarea {...field("message")} rows={5} placeholder="Tell me a bit about what you have in mind…" />
                <div className="flex justify-between">
                  {err("message") || <span />}
                  <span className="mt-1.5 text-xs text-zinc-500">{form.message.length}/1000</span>
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-black transition hover:-translate-y-0.5 hover:bg-accent-dark"
              >
                <MailIcon /> Send message
              </button>
            </form>
          </div>
        </div>
      </Reveal>

      {draft && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setDraft(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Choose your email app"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl border border-zinc-200 bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">Send with…</h3>
                <p className="mt-1 text-sm text-zinc-500">Your message is ready. Pick the app to send it from.</p>
              </div>
              <button
                onClick={() => setDraft(null)}
                aria-label="Close"
                className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                <CloseIcon />
              </button>
            </div>
            <div className="mt-6 grid gap-2">
              {providers.map((p) => (
                <button
                  key={p.name}
                  onClick={() => openWith(p.url(draft), p.name === "Default mail app")}
                  className="flex items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 text-left font-medium text-zinc-800 transition hover:border-accent hover:bg-accent/10 dark:border-zinc-800 dark:text-zinc-200"
                >
                  {p.name}
                  <MailIcon className="h-4 w-4 text-amber-600 dark:text-accent" />
                </button>
              ))}
            </div>
            <button
              onClick={copyEmail}
              className="mt-4 w-full text-center text-sm text-zinc-500 transition hover:text-zinc-900 dark:hover:text-accent"
            >
              {copied ? "Email copied ✓" : `Or copy ${profile.email}`}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
