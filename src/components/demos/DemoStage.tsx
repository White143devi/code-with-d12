"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { DemoKey, Project } from "@/data/projects";
import { ProjectDemo } from "@/components/demos";
import MobileScreen from "@/components/demos/MobileScreens";
import { DemoNotice, PhoneFrame } from "@/components/demos/kit";
import { Reveal } from "@/components/ui/Reveal";

/** Records a single anonymous view of the concept project (no personal data). */
function useTrackView(slug: string) {
  useEffect(() => {
    let cancelled = false;
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, referrer: typeof document !== "undefined" ? document.referrer.slice(0, 180) : "" }),
    }).catch(() => undefined);
    return () => {
      cancelled = true;
      void cancelled;
    };
  }, [slug]);
}

export default function DemoStage({ project }: { project: Project }) {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  useTrackView(project.slug);

  const demo = project.demoKey as DemoKey;

  return (
    <div className="relative">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1">
          {(["desktop", "mobile"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`relative cursor-pointer rounded-full px-4 py-2 font-mono text-[9px] tracking-[0.2em] uppercase transition-colors ${
                view === v ? "text-void" : "text-metal hover:text-warm"
              }`}
            >
              {view === v && (
                <motion.span
                  layoutId="demo-view-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: project.accent }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{v} interface</span>
            </button>
          ))}
        </div>
        <p className="font-mono text-[9px] tracking-[0.24em] text-steel uppercase">
          Live HTML & CSS demonstration — not a screenshot
        </p>
      </div>

      <AnimatePresence mode="wait">
        {view === "desktop" ? (
          <motion.div
            key="desktop"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProjectDemo demo={demo} />
          </motion.div>
        ) : (
          <motion.div
            key="mobile"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-8 py-4 lg:flex-row lg:items-start lg:justify-center lg:gap-14"
          >
            <PhoneFrame accent={project.accent}>
              <MobileScreen demo={demo} />
            </PhoneFrame>
            <div className="max-w-md">
              <p className="font-mono text-[9.5px] tracking-[0.3em] uppercase" style={{ color: project.accent }}>
                Mobile interface
              </p>
              <h4 className="mt-3 font-display text-[1.6rem] font-bold tracking-tight uppercase">
                {project.name} on a phone
              </h4>
              <p className="mt-4 text-[0.94rem] leading-relaxed text-metal">{project.interfaceNotes.mobile}</p>
              <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.025] p-5">
                <p className="font-mono text-[9px] tracking-[0.26em] text-metal uppercase">Desktop counterpart</p>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-warm/80">{project.interfaceNotes.desktop}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Reveal delay={0.1} className="mt-6">
        <DemoNotice>{project.demoNote}</DemoNotice>
      </Reveal>
    </div>
  );
}
