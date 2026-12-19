"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BUDGETS, BRAND, TIMELINES, whatsappLink } from "@/lib/site";
import { SERVICE_TITLES } from "@/data/services";
import { SERVICE_SELECTED } from "@/lib/events";
import { MaskedLines, Reveal } from "@/components/ui/Reveal";
import { CtaButton } from "@/components/ui/CtaButton";
import { IconArrow, IconCheck, IconClock, IconGlobe, IconMail, IconShield, IconWhatsapp } from "@/components/ui/Icons";

const PROJECT_TYPES = [
  "New website / web app",
  "Custom software or SaaS",
  "AI agent / chat system",
  "Business automation & CRM",
  "E-commerce store",
  "Marketing & lead generation",
  "Product design / UI-UX",
  "Not sure yet — advise me",
];

type Errors = Partial<Record<"name" | "email" | "service" | "budget" | "message", string>>;

type FormState = {
  name: string;
  email: string;
  company: string;
  phone: string;
  whatsapp: boolean;
  service: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    phone: "",
    whatsapp: true,
    service: SERVICE_TITLES[0],
    projectType: PROJECT_TYPES[0],
    budget: BUDGETS[2],
    timeline: TIMELINES[1],
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [ref_, setRef] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const serviceRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      setForm((f) => ({ ...f, service: detail }));
      setStatus("idle");
      window.setTimeout(() => {
        serviceRef.current?.focus({ preventScroll: true });
      }, 700);
    };
    window.addEventListener(SERVICE_SELECTED, handler);
    return () => window.removeEventListener(SERVICE_SELECTED, handler);
  }, []);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Tell us who we're speaking with";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = "A valid email is required";
    if (!form.service) next.service = "Choose a service";
    if (!form.budget) next.budget = "Choose a budget range";
    if (form.message.trim().length < 12) next.message = "A sentence or two about the project helps us prepare";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "website-contact-form" }),
      });
      const data = (await res.json()) as { ok?: boolean; reference?: string; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Submission failed");
      setRef(data.reference ?? "");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Submission failed");
    }
  }

  const field =
    "w-full rounded-2xl border bg-white/[0.03] px-4 py-3.5 text-[0.92rem] text-warm placeholder:text-steel transition-colors duration-300 focus:outline-none";
  const labelCls = "mb-2 block font-mono text-[9.5px] tracking-[0.26em] text-metal uppercase";

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-void py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-flame/10 blur-[150px]"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left: conversion narrative */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">07 — Start the conversation</p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2rem,5.2vw,4rem)] font-bold uppercase">
              <MaskedLines
                lines={[
                  <>LET&apos;S BUILD</>,
                  <span key="b" className="flame-text">
                    SOMETHING
                  </span>,
                  <span key="c" className="flame-text">
                    GREAT.
                  </span>,
                ]}
              />
            </h2>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-md text-[0.98rem] leading-relaxed text-metal">
                Send the brief, the half-formed idea, or just the problem you keep working around. We reply with
                questions, a point of view and an honest read on scope — usually within one business day.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-9 space-y-3">
                <a
                  href={whatsappLink("Hi CODE | WITH - D, I'd like to discuss a project.")}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-flame/50"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-flame text-void">
                    <IconWhatsapp className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] tracking-[0.26em] text-metal uppercase">WhatsApp direct</span>
                    <span className="mt-1 block text-[0.95rem] font-semibold text-warm">{BRAND.whatsappNumber}</span>
                  </span>
                  <IconArrow className="ml-auto h-4 w-4 shrink-0 text-metal transition-transform group-hover:translate-x-1 group-hover:text-flame" />
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-flame/50"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/12 text-flame">
                    <IconMail className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] tracking-[0.26em] text-metal uppercase">Email</span>
                    <span className="mt-1 block text-[0.95rem] font-semibold text-warm">{BRAND.email}</span>
                  </span>
                  <IconArrow className="ml-auto h-4 w-4 shrink-0 text-metal transition-transform group-hover:translate-x-1 group-hover:text-flame" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <ul className="mt-9 space-y-3.5">
                {[
                  { icon: IconClock, t: "Response within one business day", s: "Often faster on WhatsApp." },
                  { icon: IconGlobe, t: "Remote-first, worldwide", s: "Overlap windows across IST, GMT and EST." },
                  { icon: IconShield, t: "Your information stays private", s: "Never sold, never added to a blast list." },
                ].map((row) => (
                  <li key={row.t} className="flex items-start gap-3.5">
                    <row.icon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-flame" />
                    <span>
                      <span className="block text-[0.9rem] font-semibold text-warm">{row.t}</span>
                      <span className="mt-0.5 block text-[0.82rem] text-metal">{row.s}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.08}>
            <div className="glass-strong relative overflow-hidden rounded-[28px] p-6 sm:p-9">
              <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame/60 to-transparent" />

              {status === "sent" ? (
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="py-8 text-center">
                  <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-flame/12">
                    <span className="absolute inset-0 animate-pulse-ring rounded-full border border-flame/60" aria-hidden />
                    <IconCheck className="h-9 w-9 text-flame" />
                  </span>
                  <h3 className="mt-7 font-display text-[clamp(1.7rem,4vw,2.6rem)] font-bold uppercase">
                    Enquiry received.
                  </h3>
                  <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-metal">
                    Thank you — your brief is logged with the studio. We&apos;ll come back with questions and an initial
                    point of view shortly.
                  </p>
                  {ref_ && (
                    <p className="mt-5 font-mono text-[10px] tracking-[0.28em] text-flame uppercase">Reference {ref_}</p>
                  )}
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <CtaButton
                      href={whatsappLink(
                        `Hi CODE | WITH - D, I just submitted an enquiry on your website${ref_ ? ` (ref ${ref_})` : ""}. About: ${form.service}.`,
                      )}
                      variant="primary"
                    >
                      Continue on WhatsApp
                    </CtaButton>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="cursor-pointer rounded-full border border-white/15 px-6 py-3.5 text-[0.76rem] font-bold tracking-[0.16em] text-warm uppercase transition-colors hover:border-flame hover:text-flame"
                    >
                      Send another brief
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={submit} noValidate className="space-y-6">
                  <div>
                    <p className="font-mono text-[9.5px] tracking-[0.3em] text-flame uppercase">Project enquiry</p>
                    <h3 className="mt-3 font-display text-[1.6rem] font-bold uppercase sm:text-[1.9rem]">
                      Discuss your project
                    </h3>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className={labelCls} htmlFor="name">
                        Full name *
                      </label>
                      <input
                        id="name"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Alex Mercer"
                        className={`${field} ${errors.name ? "border-flame" : "border-white/10 focus:border-flame/70"}`}
                      />
                      {errors.name && <p className="mt-1.5 text-[0.72rem] text-flame2">{errors.name}</p>}
                    </div>
                    <div>
                      <label className={labelCls} htmlFor="email">
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="alex@company.com"
                        className={`${field} ${errors.email ? "border-flame" : "border-white/10 focus:border-flame/70"}`}
                      />
                      {errors.email && <p className="mt-1.5 text-[0.72rem] text-flame2">{errors.email}</p>}
                    </div>
                    <div>
                      <label className={labelCls} htmlFor="company">
                        Company
                      </label>
                      <input
                        id="company"
                        value={form.company}
                        onChange={(e) => update("company", e.target.value)}
                        placeholder="Company or brand"
                        className={`${field} border-white/10 focus:border-flame/70`}
                      />
                    </div>
                    <div>
                      <label className={labelCls} htmlFor="phone">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="phone"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+91 00000 00000"
                        className={`${field} border-white/10 focus:border-flame/70`}
                      />
                    </div>
                    <div>
                      <label className={labelCls} htmlFor="service">
                        Service needed *
                      </label>
                      <select
                        id="service"
                        ref={serviceRef}
                        value={form.service}
                        onChange={(e) => update("service", e.target.value)}
                        className={`${field} border-white/10 focus:border-flame/70`}
                      >
                        {SERVICE_TITLES.map((s) => (
                          <option key={s} value={s} className="bg-graphite">
                            {s}
                          </option>
                        ))}
                        <option value="Not sure yet" className="bg-graphite">
                          Not sure yet
                        </option>
                      </select>
                      {errors.service && <p className="mt-1.5 text-[0.72rem] text-flame2">{errors.service}</p>}
                    </div>
                    <div>
                      <label className={labelCls} htmlFor="projectType">
                        Project type
                      </label>
                      <select
                        id="projectType"
                        value={form.projectType}
                        onChange={(e) => update("projectType", e.target.value)}
                        className={`${field} border-white/10 focus:border-flame/70`}
                      >
                        {PROJECT_TYPES.map((p) => (
                          <option key={p} value={p} className="bg-graphite">
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <span className={labelCls}>Budget range *</span>
                    <div className="flex flex-wrap gap-2">
                      {BUDGETS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => update("budget", b)}
                          className={`cursor-pointer rounded-full border px-4 py-2.5 text-[0.76rem] font-semibold transition-all duration-300 ${
                            form.budget === b
                              ? "border-flame bg-flame text-void"
                              : "border-white/12 text-metal hover:border-white/30 hover:text-warm"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                    {errors.budget && <p className="mt-1.5 text-[0.72rem] text-flame2">{errors.budget}</p>}
                  </div>

                  <div>
                    <span className={labelCls}>Timeline</span>
                    <div className="flex flex-wrap gap-2">
                      {TIMELINES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => update("timeline", t)}
                          className={`cursor-pointer rounded-full border px-4 py-2.5 text-[0.76rem] font-semibold transition-all duration-300 ${
                            form.timeline === t
                              ? "border-flame/70 bg-flame/12 text-flame"
                              : "border-white/12 text-metal hover:border-white/30 hover:text-warm"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className={labelCls} htmlFor="message">
                      Project requirements *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="What are you building, who is it for, and what needs to change?"
                      className={`${field} resize-y border-white/10 focus:border-flame/70 ${errors.message ? "border-flame" : ""}`}
                    />
                    {errors.message && <p className="mt-1.5 text-[0.72rem] text-flame2">{errors.message}</p>}
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
                        form.whatsapp ? "border-flame bg-flame text-void" : "border-white/25"
                      }`}
                    >
                      {form.whatsapp && <IconCheck className="h-3.5 w-3.5" />}
                    </span>
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={form.whatsapp}
                      onChange={(e) => update("whatsapp", e.target.checked)}
                    />
                    <span className="text-[0.84rem] leading-relaxed text-metal">
                      You may contact me on WhatsApp for a faster conversation about this project.
                    </span>
                  </label>

                  {status === "error" && (
                    <p className="rounded-xl border border-flame/40 bg-flame/8 px-4 py-3 text-[0.82rem] text-flame2">
                      {errorMsg}. If it keeps happening, message us directly on WhatsApp.
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full bg-flame px-7 py-4 text-[0.78rem] font-bold tracking-[0.16em] text-void uppercase disabled:opacity-70"
                    >
                      <span className="absolute inset-0 -translate-x-full bg-warm transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
                      <span className="relative z-10">
                        {status === "sending" ? "Transmitting…" : "Send project brief"}
                      </span>
                      <IconArrow className="relative z-10 h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </button>
                    <a
                      href={whatsappLink("Hi CODE | WITH - D, I'd prefer to chat on WhatsApp about a project.")}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-6 py-4 text-[0.76rem] font-bold tracking-[0.16em] text-warm uppercase transition-colors hover:border-flame hover:text-flame"
                    >
                      <IconWhatsapp className="h-4 w-4" /> Prefer WhatsApp
                    </a>
                  </div>
                  <p className="font-mono text-[9px] tracking-[0.2em] text-steel uppercase">
                    * Required — we reply to every serious enquiry
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
