"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { IconArrowUpRight } from "@/components/ui/Icons";

export default function ProjectCard({ project, tall = false }: { project: Project; tall?: boolean }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <Link
        href={`/work/${project.slug}`}
        className={`relative block overflow-hidden rounded-[26px] border border-white/8 bg-graphite transition-colors duration-500 hover:border-white/20 ${
          tall ? "h-[420px] sm:h-[520px]" : "h-[360px] sm:h-[420px]"
        }`}
      >
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={project.image}
            alt={`${project.name} — ${project.category}`}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover opacity-70 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.09] group-hover:opacity-95"
          />
        </div>
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: `linear-gradient(to top, rgba(5,5,10,0.97) 4%, rgba(5,5,10,0.72) 42%, rgba(5,5,10,0.15) 100%)`,
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle at 50% 120%, ${project.accentSoft}, transparent 65%)` }}
        />

        {/* top row */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-6">
          <span className="font-mono text-[10px] tracking-[0.28em] text-warm/60 uppercase">{project.index}</span>
          <span className="overflow-hidden rounded-full border border-white/15 bg-void/60 px-3 py-1.5 backdrop-blur-sm">
            <motion.span
              key={project.category}
              initial={{ y: 0 }}
              className="block font-mono text-[8.5px] tracking-[0.2em] whitespace-nowrap text-warm/85 uppercase"
            >
              {project.label.split("·")[0].trim()}
            </motion.span>
          </span>
        </div>

        {/* bottom content */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <p
            className="font-mono text-[9px] tracking-[0.26em] uppercase transition-colors duration-500"
            style={{ color: project.accent }}
          >
            {project.category}
          </p>
          <h3 className="mt-2.5 font-display text-[clamp(1.7rem,3.6vw,2.7rem)] font-bold tracking-[-0.03em] text-warm uppercase">
            {project.name}
          </h3>
          <p className="mt-3 max-w-md text-[0.86rem] leading-relaxed text-warm/70 transition-all duration-500 sm:max-h-0 sm:overflow-hidden sm:opacity-0 sm:group-hover:max-h-24 sm:group-hover:opacity-100">
            {project.uspShort}
          </p>
          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-[0.72rem] font-bold tracking-[0.18em] text-warm uppercase">
              View project
              <span className="relative h-px w-8 overflow-hidden bg-white/25">
                <span className="absolute inset-0 -translate-x-full bg-flame transition-transform duration-500 group-hover:translate-x-0" />
              </span>
            </span>
            <span
              className="grid h-11 w-11 place-items-center rounded-full border transition-all duration-500 group-hover:rotate-45"
              style={{ borderColor: `${project.accent}55`, color: project.accent }}
            >
              <IconArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
