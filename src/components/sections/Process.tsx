"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MaskedLines, Reveal } from "@/components/ui/Reveal";
import { IconCheck, IconClock } from "@/components/ui/Icons";

const STAGES = [
  {
    n: "01",
    title: "Discover",
    duration: "Week 1",
    summary: "Understand business goals, users and requirements.",
    detail:
      "We start with a working session and a written brief: what the business is trying to change, who the product is for, what already exists, and what success looks like in numbers. Technical constraints, integrations and data ownership are mapped here.",
    outputs: ["Discovery brief", "Stakeholder & user map", "Systems audit", "Success metrics"],
  },
  {
    n: "02",
    title: "Strategize",
    duration: "Week 1 – 2",
    summary: "Develop the technical and creative roadmap.",
    detail:
      "Scope becomes a sequenced plan: architecture decisions, phase breakdown, effort estimate, risk list and the technology choices behind each. You see exactly what gets built, in which order, and why.",
    outputs: ["Solution architecture", "Phased roadmap", "Fixed estimate", "Risk & assumption log"],
  },
  {
    n: "03",
    title: "Design",
    duration: "Week 2 – 4",
    summary: "Create the visual system, prototypes and user experience.",
    detail:
      "Information architecture, wireframes, a token-based visual system and interactive prototypes. Design is reviewed against real content and real flows, not lorem ipsum, so engineering inherits decisions that hold up.",
    outputs: ["Wireframes & flows", "Design system tokens", "Interactive prototype", "Motion specification"],
  },
  {
    n: "04",
    title: "Develop",
    duration: "Week 3 – 8",
    summary: "Engineer, integrate, test and optimize.",
    detail:
      "Typed, tested code shipped in weekly increments to a staging environment you can click through at any time. Integrations, automations and AI components are wired with logging, guardrails and role-based access.",
    outputs: ["Weekly staging builds", "API & automation layer", "QA + accessibility pass", "Performance budget"],
  },
  {
    n: "05",
    title: "Launch & Evolve",
    duration: "Ongoing",
    summary: "Deploy, monitor and improve continuously.",
    detail:
      "Deployment, analytics instrumentation, monitoring and a documented handover. Then the improvement loop: review real usage, prioritise the next increment, and keep the system moving forward.",
    outputs: ["Production deploy", "Instrumentation & monitoring", "Team handover docs", "Optimisation roadmap"],
  },
];

export default function Process() {
  const [active, setActive] = useState(0);
  const stage = STAGES[active];

  return (
    <section id="process" className="relative scroll-mt-24 overflow-hidden bg-charcoal py-24 sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-20" aria-hidden />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">05 — How we work</p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,5.6vw,4.4rem)] font-bold uppercase">
              <MaskedLines lines={[<>A PROCESS</>, <span key="b" className="flame-text">YOU CAN SEE</span>, <>INTO.</>]} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="text-[0.98rem] leading-relaxed text-metal lg:pb-2">
              Five stages, no black box. You always know which stage we are in, what was decided, what is next and what
              it costs. Select a stage to see exactly what happens inside it.
            </p>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="mt-14">
          <div className="relative hidden md:block">
            <div className="absolute top-[27px] right-0 left-0 h-px bg-white/10" />
            <motion.div
              className="absolute top-[27px] left-0 h-px bg-flame"
              animate={{ width: `${((active + 1) / STAGES.length) * 100}%` }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
            {STAGES.map((s, i) => {
              const isActive = i === active;
              const isDone = i < active;
              return (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => setActive(i)}
                  className="group cursor-pointer text-left"
                  aria-pressed={isActive}
                >
                  <div className="flex items-center gap-3 md:block">
                    <span
                      className={`relative grid h-14 w-14 shrink-0 place-items-center rounded-full border font-mono text-[11px] transition-all duration-500 ${
                        isActive
                          ? "border-flame bg-flame text-void"
                          : isDone
                            ? "border-flame/50 bg-flame/10 text-flame"
                            : "border-white/12 bg-graphite text-steel group-hover:border-white/30 group-hover:text-warm"
                      }`}
                    >
                      {isDone ? <IconCheck className="h-5 w-5" /> : s.n}
                      {isActive && (
                        <span className="absolute inset-0 animate-pulse-ring rounded-full border border-flame" aria-hidden />
                      )}
                    </span>
                    <h3
                      className={`mt-0 font-display text-[1.15rem] font-bold tracking-tight uppercase transition-colors duration-400 md:mt-5 md:text-[1.35rem] ${
                        isActive ? "text-flame" : "text-warm/80 group-hover:text-warm"
                      }`}
                    >
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-2 hidden text-[0.82rem] leading-snug text-metal md:block">{s.summary}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage detail */}
        <div className="mt-12 overflow-hidden rounded-[28px] border border-white/8 bg-void">
          <motion.div
            key={stage.n}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-mono text-[10px] tracking-[0.3em] text-flame uppercase">Stage {stage.n}</span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/12 px-3 py-1.5 font-mono text-[9.5px] tracking-[0.18em] text-metal uppercase">
                  <IconClock className="h-3.5 w-3.5" /> {stage.duration}
                </span>
              </div>
              <h3 className="mt-5 font-display text-[clamp(1.9rem,4.4vw,3.1rem)] font-bold uppercase">{stage.title}</h3>
              <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-warm/78">{stage.detail}</p>
            </div>
            <div className="rounded-2xl border border-white/8 bg-white/[0.025] p-6">
              <p className="font-mono text-[9px] tracking-[0.28em] text-metal uppercase">What you receive</p>
              <ul className="mt-5 space-y-3.5">
                {stage.outputs.map((o, i) => (
                  <motion.li
                    key={o}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                    className="flex items-start gap-3 text-[0.88rem] text-warm/85"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-flame" />
                    {o}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
