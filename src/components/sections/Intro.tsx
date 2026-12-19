"use client";

import { motion } from "framer-motion";
import { MaskedLines, Reveal } from "@/components/ui/Reveal";
import { BRAND } from "@/lib/site";
import { IconCompass, IconCube, IconSparkle } from "@/components/ui/Icons";

const PRINCIPLES = [
  {
    n: "01",
    title: "Think Beyond.",
    icon: IconCompass,
    body:
      "We start from the business outcome, not the technology. Every engagement opens with hard questions about who the product is for, what it must change, and what it must be able to become in two years.",
    points: ["Opportunity mapping", "Technical feasibility", "Competitive teardown"],
  },
  {
    n: "02",
    title: "Engineer Precisely.",
    icon: IconCube,
    body:
      "Typed codebases, tested integrations, documented decisions. We build the way a serious product team builds — because you inherit this system long after launch day.",
    points: ["Architecture first", "Security & access control", "Performance budgets"],
  },
  {
    n: "03",
    title: "Grow Intelligently.",
    icon: IconSparkle,
    body:
      "Launch is the beginning of the feedback loop. We instrument what matters, automate the repetitive work, and keep improving the system against real usage and real revenue signals.",
    points: ["Instrumented launches", "Automation roadmap", "Continuous optimisation"],
  },
];

export default function Intro() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-charcoal py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-40 h-[28rem] w-[28rem] rounded-full bg-flame/8 blur-[140px]"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* Sticky narrative column */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">01 — Introduction</p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,5.6vw,4.4rem)] font-bold uppercase">
              <MaskedLines
                lines={[
                  <>NOT JUST DIGITAL.</>,
                  <span key="2" className="flame-text">
                    INTELLIGENTLY BUILT.
                  </span>,
                ]}
              />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-lg text-[1rem] leading-relaxed text-warm/75 sm:text-[1.06rem]">
                {BRAND.name} sits at the intersection of technology, design, automation and digital strategy. We are not
                a vendor who delivers a file and disappears — we are the team that translates an ambitious idea into a
                working system that solves an actual business problem.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-metal">
                {BRAND.philosophy} That means clean architecture, honest scoping, design that reduces friction, and
                automation that gives your team its week back.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <dl className="mt-10 grid max-w-lg grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/5">
                {[
                  { k: "Operating model", v: "Remote-first, worldwide" },
                  { k: "Engagement", v: "Fixed scope or retainer" },
                  { k: "Delivery", v: "Weekly visible progress" },
                  { k: "Handover", v: "Documented, typed, tested" },
                ].map((row) => (
                  <div key={row.k} className="bg-charcoal px-4 py-4">
                    <dt className="font-mono text-[9px] tracking-[0.24em] text-steel uppercase">{row.k}</dt>
                    <dd className="mt-1.5 text-[0.86rem] font-semibold text-warm">{row.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Principles */}
          <div className="space-y-4">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.08}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="group glass relative overflow-hidden rounded-[26px] p-7 sm:p-9"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-5">
                      <span className="font-mono text-[11px] tracking-[0.2em] text-flame">{p.n}</span>
                      <div>
                        <h3 className="font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold tracking-tight uppercase">
                          {p.title}
                        </h3>
                        <p className="mt-4 max-w-md text-[0.94rem] leading-relaxed text-metal">{p.body}</p>
                      </div>
                    </div>
                    <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-flame transition-all duration-500 group-hover:border-flame/50 group-hover:bg-flame group-hover:text-void sm:grid">
                      <p.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2 pl-0 sm:pl-10">
                    {p.points.map((pt) => (
                      <li
                        key={pt}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[9.5px] tracking-[0.16em] text-warm/70 uppercase transition-colors duration-500 group-hover:border-flame/30"
                      >
                        {pt}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
