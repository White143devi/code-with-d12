"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SERVICES, type Service } from "@/data/services";
import { selectService } from "@/lib/events";
import { MaskedLines, Reveal } from "@/components/ui/Reveal";
import {
  IconArrowUpRight,
  IconCheck,
  IconCode,
  IconFlow,
  IconLayers,
  IconMegaphone,
  IconNeural,
  IconTarget,
  IconTerminal,
} from "@/components/ui/Icons";

const ICONS: Record<Service["icon"], typeof IconCode> = {
  code: IconCode,
  terminal: IconTerminal,
  neural: IconNeural,
  flow: IconFlow,
  megaphone: IconMegaphone,
  target: IconTarget,
  layers: IconLayers,
};

export default function Services() {
  const [open, setOpen] = useState<string | null>(SERVICES[0].slug);

  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden bg-void py-24 sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-20" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute top-10 right-0 h-[30rem] w-[30rem] rounded-full bg-flame/7 blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">02 — Capabilities</p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,5.8vw,4.6rem)] font-bold uppercase">
              <MaskedLines lines={[<>SEVEN WAYS</>, <span key="b" className="flame-text">WE MOVE</span>, <>BUSINESSES.</>]} />
            </h2>
          </div>
          <Reveal delay={0.12}>
            <p className="max-w-xl text-[1rem] leading-relaxed text-metal lg:pb-3">
              Each capability is a discipline with its own craft standards — and they compound. A website becomes a
              funnel when lead generation is wired in; software becomes leverage when automation and AI agents run on
              top of it. Open a service to see exactly what we deliver.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-white/8">
          {SERVICES.map((s, i) => {
            const isOpen = open === s.slug;
            const Icon = ICONS[s.icon];
            return (
              <Reveal key={s.slug} delay={Math.min(i * 0.05, 0.3)} y={20}>
                <div
                  className={`group relative border-b border-white/8 transition-colors duration-500 ${
                    isOpen ? "bg-gradient-to-r from-flame/[0.07] via-transparent to-transparent" : "hover:bg-white/[0.02]"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute top-0 left-0 h-full w-[2px] origin-top bg-flame transition-transform duration-500 ${
                      isOpen ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : s.slug)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center gap-5 px-3 py-7 text-left sm:gap-8 sm:px-6"
                  >
                    <span
                      className={`font-mono text-[11px] tracking-[0.18em] transition-colors duration-400 ${
                        isOpen ? "text-flame" : "text-steel"
                      }`}
                    >
                      {s.index}
                    </span>
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-all duration-500 sm:h-12 sm:w-12 ${
                        isOpen ? "border-flame bg-flame text-void" : "border-white/10 bg-white/[0.03] text-warm/70"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                        <span
                          className={`font-display text-[clamp(1.35rem,3.4vw,2.35rem)] font-bold tracking-tight uppercase transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isOpen ? "text-warm sm:translate-x-1" : "text-warm/85 group-hover:sm:translate-x-1"
                          }`}
                        >
                          {s.title}
                        </span>
                        <span className="hidden text-[0.82rem] text-metal italic md:inline">{s.tagline}</span>
                      </span>
                    </span>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                        isOpen ? "rotate-45 border-flame text-flame" : "border-white/12 text-metal group-hover:border-flame/60"
                      }`}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 px-3 pt-1 pb-10 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:pl-24">
                          <div>
                            <p className="max-w-2xl text-[0.98rem] leading-relaxed text-warm/80">{s.summary}</p>
                            <ul className="mt-6 flex flex-wrap gap-2">
                              {s.deliverables.map((d) => (
                                <li
                                  key={d}
                                  className="rounded-full border border-white/10 bg-white/[0.035] px-3.5 py-1.5 text-[0.76rem] text-warm/80 transition-colors duration-300 hover:border-flame/45 hover:text-warm"
                                >
                                  {d}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-5">
                            <p className="font-mono text-[9px] tracking-[0.28em] text-metal uppercase">Business benefit</p>
                            <ul className="mt-4 space-y-3">
                              {s.benefits.map((b) => (
                                <li key={b} className="flex items-start gap-2.5 text-[0.85rem] leading-snug text-warm/80">
                                  <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-flame" />
                                  {b}
                                </li>
                              ))}
                            </ul>
                            <button
                              type="button"
                              onClick={() => selectService(s.title)}
                              className="mt-6 inline-flex w-full cursor-pointer items-center justify-between gap-3 rounded-full border border-flame/45 px-5 py-3 text-[0.72rem] font-bold tracking-[0.16em] text-flame uppercase transition-colors duration-400 hover:bg-flame hover:text-void"
                            >
                              {s.cta}
                              <IconArrowUpRight className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
