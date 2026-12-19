"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import ParticleField from "@/components/hero/ParticleField";
import ScrambleText from "@/components/ui/ScrambleText";
import { CtaButton } from "@/components/ui/CtaButton";
import { IconBolt, IconCube, IconGlobe, IconNeural, IconSparkle } from "@/components/ui/Icons";
import { BRAND } from "@/lib/site";

const STATS = [
  { value: "07", label: "Concept systems shipped as demos" },
  { value: "07", label: "Core capability disciplines" },
  { value: "24/7", label: "Asynchronous global delivery" },
  { value: "100%", label: "Remote-first operating model" },
];

const MARQUEE = [
  "AI Agents",
  "Custom Software",
  "Business Automation",
  "Product Design",
  "E-commerce",
  "Lead Generation",
  "SaaS Platforms",
  "Digital Growth",
  "Design Systems",
  "API Integrations",
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "55%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width - 0.5);
      my.set((e.clientY - r.top) / r.height - 0.5);
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <section id="home" ref={ref} className="noise relative min-h-[100svh] w-full overflow-hidden bg-void pt-28 pb-16">
      {/* Layered background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="/images/hero-abstract.svg"
            alt="Abstract digital architecture — layered metallic structures and orange light"
            fill
            priority
            sizes="100vw"
            className="scale-110 object-cover opacity-55"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/55 to-void" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,90,31,0.20),transparent_45%),radial-gradient(circle_at_82%_70%,rgba(139,125,255,0.16),transparent_48%)]" />
      </motion.div>
      <div className="grid-bg absolute inset-0 z-[1] opacity-[0.35]" aria-hidden />
      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden>
        <ParticleField />
      </div>

      <motion.div style={{ y: contentY, opacity: fade }} className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-flame opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-flame" />
              </span>
              <ScrambleText
                text="Global digital innovation studio"
                className="font-mono text-[10px] tracking-[0.28em] text-warm/80 uppercase"
                speed={26}
                startDelay={120}
              />
            </motion.div>

            <h1
              aria-label="We engineer digital possibilities."
              className="mt-7 font-display text-[clamp(2.7rem,8.6vw,7.2rem)] font-bold tracking-[-0.045em] uppercase"
            >
              {["WE ENGINEER ", "DIGITAL "].map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={{ y: "115%" }}
                    animate={{ y: "0%" }}
                    transition={{ delay: 1.78 + i * 0.12, duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden">
                <motion.span
                  className="flame-text block"
                  initial={{ y: "115%" }}
                  animate={{ y: "0%" }}
                  transition={{ delay: 2.02, duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  POSSIBILITIES.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-metal sm:text-[1.1rem]"
            >
              From intelligent AI systems to immersive digital experiences, we build technology that moves businesses
              forward.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-3.5"
            >
              <CtaButton href="#portfolio" variant="primary">
                Explore Our Work
              </CtaButton>
              <CtaButton href="#contact" variant="outline" arrow={false}>
                Start a Project
              </CtaButton>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.6, duration: 0.9 }}
              className="mt-8 font-mono text-[10px] tracking-[0.26em] text-steel uppercase"
            >
              {BRAND.tagline} · {BRAND.supporting}
            </motion.p>
          </div>

          {/* Floating 3D glass composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.95, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: 1200 }}
            className="relative hidden h-[520px] lg:block"
            aria-hidden
          >
            <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative h-full w-full">
              {/* main panel */}
              <div
                className="glass-strong absolute top-6 right-4 w-[78%] rounded-[26px] p-5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]"
                style={{ transform: "translateZ(40px)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] tracking-[0.28em] text-flame uppercase">Live build console</span>
                  <span className="flex gap-1.5">
                    <i className="h-1.5 w-1.5 rounded-full bg-flame" />
                    <i className="h-1.5 w-1.5 rounded-full bg-white/25" />
                    <i className="h-1.5 w-1.5 rounded-full bg-white/25" />
                  </span>
                </div>
                <div className="mt-4 space-y-2.5">
                  {[
                    { label: "AI agent orchestration", v: 92, c: "#8b7dff" },
                    { label: "Workflow automation", v: 78, c: "#ff5a1f" },
                    { label: "Design system coverage", v: 86, c: "#35d6c4" },
                  ].map((row, i) => (
                    <div key={row.label}>
                      <div className="flex justify-between font-mono text-[9.5px] tracking-[0.16em] text-metal uppercase">
                        <span>{row.label}</span>
                        <span style={{ color: row.c }}>{row.v}%</span>
                      </div>
                      <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-white/8">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: row.c }}
                          initial={{ width: 0 }}
                          animate={{ width: `${row.v}%` }}
                          transition={{ delay: 2.3 + i * 0.18, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[IconNeural, IconCube, IconBolt].map((Icon, i) => (
                    <div key={i} className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
                      <Icon className="h-4 w-4 text-flame" />
                      <div className="mt-2 h-1 w-8 rounded-full bg-white/15" />
                      <div className="mt-1.5 h-1 w-12 rounded-full bg-white/8" />
                    </div>
                  ))}
                </div>
              </div>

              {/* floating chip 1 */}
              <div className="animate-float-slow absolute top-0 left-0 w-[46%]" style={{ transform: "translateZ(90px)" }}>
                <div className="glass rounded-2xl p-4">
                  <IconSparkle className="h-5 w-5 text-flame" />
                  <p className="mt-2.5 font-display text-[0.95rem] font-bold text-warm">Intelligent systems</p>
                  <p className="mt-1 text-[0.72rem] leading-relaxed text-metal">
                    Agents grounded in your data, with human approval gates.
                  </p>
                </div>
              </div>

              {/* floating chip 2 */}
              <div
                className="animate-float-slow absolute bottom-16 left-2 w-[42%]"
                style={{ transform: "translateZ(70px)", animationDelay: "1.4s" }}
              >
                <div className="glass rounded-2xl p-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-aqua" />
                    <span className="font-mono text-[9px] tracking-[0.24em] text-metal uppercase">Deployed</span>
                  </div>
                  <p className="mt-2 font-display text-[0.95rem] font-bold text-warm">Automation live</p>
                  <svg viewBox="0 0 120 34" className="mt-2.5 h-9 w-full">
                    <path
                      d="M2 28 L22 20 L42 24 L62 10 L82 15 L102 5 L118 9"
                      fill="none"
                      stroke="#ff5a1f"
                      strokeWidth="1.6"
                      className="animate-dash"
                    />
                    <path
                      d="M2 28 L22 20 L42 24 L62 10 L82 15 L102 5 L118 9 L118 34 L2 34Z"
                      fill="url(#heroFade)"
                      opacity="0.5"
                    />
                    <defs>
                      <linearGradient id="heroFade" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff5a1f" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#ff5a1f" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* rotating ring */}
              <div className="absolute -right-6 bottom-0 h-56 w-56" style={{ transform: "translateZ(20px)" }}>
                <div className="absolute inset-0 rounded-full border border-white/8" />
                <div className="absolute inset-6 rounded-full border border-flame/25" />
                <div className="absolute inset-14 rounded-full border border-white/10" />
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
                >
                  <span className="absolute top-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-flame shadow-[0_0_18px_rgba(255,90,31,0.9)]" />
                </motion.div>
                <div className="absolute inset-0 grid place-items-center">
                  <IconGlobe className="h-9 w-9 text-warm/25" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/8 bg-white/5 lg:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-void/80 px-5 py-6 backdrop-blur-sm">
              <p className="font-display text-3xl font-bold text-flame sm:text-4xl">{s.value}</p>
              <p className="mt-2 text-[0.76rem] leading-snug text-metal">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Marquee */}
      <div className="relative mt-14 border-y border-white/8 bg-charcoal/60 py-4 backdrop-blur-sm">
        <div className="edge-fade flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} className="flex items-center gap-10 font-mono text-[11px] tracking-[0.28em] whitespace-nowrap text-metal uppercase">
                {m}
                <span className="h-1 w-1 rounded-full bg-flame" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <Link
        href="#about"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        aria-label="Scroll to introduction"
      >
        <span className="font-mono text-[9px] tracking-[0.34em] text-steel uppercase transition-colors group-hover:text-flame">
          Scroll
        </span>
        <span className="relative h-11 w-px overflow-hidden bg-white/15">
          <span className="animate-bob absolute inset-x-0 top-0 h-4 bg-flame" />
        </span>
      </Link>
    </section>
  );
}
