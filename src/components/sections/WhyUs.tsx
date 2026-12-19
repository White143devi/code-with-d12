"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MaskedLines, Reveal } from "@/components/ui/Reveal";
import { IconBolt, IconCube, IconGlobe, IconLayers, IconNeural, IconShield } from "@/components/ui/Icons";

const REASONS = [
  {
    n: "01",
    icon: IconNeural,
    title: "Technology Meets Creativity",
    body: "Engineering rigour and design sensibility in the same team. No handoff gaps, no compromise on either side.",
  },
  {
    n: "02",
    icon: IconBolt,
    title: "Intelligent Automation",
    body: "We look for the repetitive 40% of your operation first — that is usually where the fastest return lives.",
  },
  {
    n: "03",
    icon: IconLayers,
    title: "Design-Led Development",
    body: "Interfaces are prototyped and validated before engineering starts, so we build the right thing once.",
  },
  {
    n: "04",
    icon: IconCube,
    title: "Business-Focused Solutions",
    body: "Every feature has to answer to an outcome: revenue, retention, cost, speed or trust.",
  },
  {
    n: "05",
    icon: IconGlobe,
    title: "Remote Global Collaboration",
    body: "Async-first communication, shared boards, recorded walkthroughs and timezone-flexible overlap windows.",
  },
  {
    n: "06",
    icon: IconShield,
    title: "End-to-End Digital Execution",
    body: "Strategy, design, build, integration, launch and optimisation — one accountable partner, not four vendors.",
  },
];

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  return (
    <section id="why" className="relative scroll-mt-24 overflow-hidden bg-void py-24 sm:py-32">
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">04 — Differentiation</p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(1.95rem,4.9vw,3.9rem)] font-bold uppercase">
              <MaskedLines
                lines={[
                  <>WE DON&apos;T JUST BUILD</>,
                  <>DIGITAL PRODUCTS.</>,
                  <span key="c" className="flame-text">
                    WE BUILD BUSINESS
                  </span>,
                  <span key="d" className="flame-text">
                    ADVANTAGES.
                  </span>,
                ]}
              />
            </h2>
            <Reveal delay={0.14}>
              <p className="mt-8 max-w-xl text-[1rem] leading-relaxed text-metal">
                A pretty website that nobody finds is decoration. Powerful software nobody adopts is waste. We hold both
                sides of that tension at once — technology-first thinking, creative problem solving, scalable
                engineering and business-oriented execution — and we work remotely with clients worldwide without
                losing the feel of a single accountable team.
              </p>
            </Reveal>
          </div>

          <div ref={ref} className="relative">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[28px] border border-white/10">
              <motion.div style={{ y, scale }} className="absolute inset-0">
                <Image
                  src="/images/studio.svg"
                  alt="Remote digital studio workspace at night with warm orange light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="glass rounded-2xl p-5">
                  <p className="font-mono text-[9px] tracking-[0.28em] text-flame uppercase">Continuous improvement</p>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-warm/80">
                    Every launch ships instrumented. We review the data with you, then iterate — the system gets sharper
                    every cycle instead of ageing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why list */}
        <div className="mt-20">
          <Reveal>
            <h3 className="font-display text-[clamp(1.5rem,3.4vw,2.4rem)] font-bold tracking-tight uppercase">
              Why <span className="flame-text">CODE | WITH - D</span>?
            </h3>
          </Reveal>
          <div className="mt-9 grid gap-px overflow-hidden rounded-[26px] border border-white/8 bg-white/6 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r, i) => (
              <Reveal key={r.n} delay={i * 0.06} y={22}>
                <div className="group relative h-full overflow-hidden bg-void px-6 py-8 transition-colors duration-500 hover:bg-graphite">
                  <span
                    aria-hidden
                    className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-flame/12 opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                  />
                  <div className="relative flex items-center justify-between">
                    <r.icon className="h-6 w-6 text-flame transition-transform duration-500 group-hover:scale-110" />
                    <span className="font-mono text-[10px] tracking-[0.24em] text-steel">{r.n}</span>
                  </div>
                  <h4 className="relative mt-6 font-display text-[1.12rem] leading-snug font-bold text-warm">{r.title}</h4>
                  <p className="relative mt-3 text-[0.87rem] leading-relaxed text-metal">{r.body}</p>
                  <span className="relative mt-6 block h-px w-full origin-left scale-x-0 bg-flame transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
