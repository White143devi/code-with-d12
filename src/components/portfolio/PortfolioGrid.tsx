"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { FILTERS, PROJECTS, type FilterKey } from "@/data/projects";
import ProjectCard from "@/components/portfolio/ProjectCard";
import { MaskedLines, Reveal } from "@/components/ui/Reveal";
import { CtaButton } from "@/components/ui/CtaButton";

export default function PortfolioGrid({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<FilterKey>("all");

  const shown = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.filters.includes(filter))),
    [filter],
  );

  return (
    <section id="portfolio" className="relative scroll-mt-24 overflow-hidden bg-charcoal py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame/40 to-transparent"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">03 — Selected work</p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,6vw,4.8rem)] font-bold uppercase">
              <MaskedLines
                lines={[
                  <>SEVEN CONCEPT</>,
                  <span key="b" className="flame-text">
                    SYSTEMS, BUILT
                  </span>,
                  <>END TO END.</>,
                ]}
              />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-md text-[0.96rem] leading-relaxed text-metal">
              Independent showcase projects — original concepts designed and engineered in-house to demonstrate how we
              think, build and finish. Each one has its own visual language, interface architecture and live interactive
              demonstration.
            </p>
          </Reveal>
        </div>

        {/* Filters */}
        <Reveal delay={0.14}>
          <div className="mt-12 flex flex-wrap gap-2.5">
            {FILTERS.map((f) => {
              const count = f.key === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.filters.includes(f.key)).length;
              const isActive = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`relative cursor-pointer overflow-hidden rounded-full border px-4.5 py-2.5 text-[0.72rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-400 ${
                    isActive
                      ? "border-flame text-void"
                      : "border-white/12 text-metal hover:border-white/30 hover:text-warm"
                  }`}
                >
                  {isActive && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 bg-flame" transition={{ type: "spring", stiffness: 340, damping: 30 }} />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {f.label}
                    <span className={`font-mono text-[9px] ${isActive ? "text-void/60" : "text-steel"}`}>
                      {String(count).padStart(2, "0")}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Mosaic grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => {
              const isLast = i === shown.length - 1;
              const oddTail = shown.length % 2 === 1 && isLast;
              const wide = !oddTail && (i % 4 === 0 || i % 4 === 3);
              const span = shown.length === 1 || oddTail ? "lg:col-span-12" : wide ? "lg:col-span-7" : "lg:col-span-5";
              return (
                <div key={p.slug} className={span}>
                  <ProjectCard project={p} tall={wide || shown.length === 1 || oddTail} />
                </div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {!compact && (
          <Reveal delay={0.1} className="mt-14 flex flex-col items-center gap-5 text-center">
            <p className="max-w-xl text-[0.92rem] leading-relaxed text-metal">
              Want a system like this for your own business — but built around your data, your customers and your
              workflow? That is the actual job.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <CtaButton href="/work">Browse all projects</CtaButton>
              <CtaButton href="#contact" variant="outline">
                Discuss your project
              </CtaButton>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
