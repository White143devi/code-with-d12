"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Counts to a target value once visible. Respects reduced motion. */
export function useCountUp(target: number, duration = 1200, decimals = 0) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Number((target * eased).toFixed(decimals)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, duration, decimals, reduce]);

  return { ref, value };
}

export function Counter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const { ref, value: v } = useCountUp(value, 1300, decimals);
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {prefix}
      {v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/** Browser-style window chrome that wraps a live interface demo. */
export function DemoWindow({
  url,
  accent = "#ff5a1f",
  children,
  className,
  badge,
}: {
  url: string;
  accent?: string;
  children: ReactNode;
  className?: string;
  badge?: string;
}) {
  return (
    <div
      className={cn("overflow-hidden rounded-[20px] border border-white/10 bg-[#08080c] shadow-[0_40px_120px_-50px_rgba(0,0,0,1)]", className)}
      style={{ boxShadow: `0 40px 120px -60px ${accent}55` }}
    >
      <div className="flex items-center gap-3 border-b border-white/8 bg-white/[0.03] px-4 py-3">
        <span className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto flex max-w-[62%] items-center gap-2 rounded-full border border-white/8 bg-black/40 px-3 py-1 font-mono text-[9px] text-metal">
          <i className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          <span className="truncate">{url}</span>
        </span>
        {badge && (
          <span className="hidden rounded-full border border-white/10 px-2.5 py-1 font-mono text-[8px] tracking-[0.18em] text-metal uppercase sm:block">
            {badge}
          </span>
        )}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/** Phone frame used for the mobile interface demonstration. */
export function PhoneFrame({ children, accent = "#ff5a1f" }: { children: ReactNode; accent?: string }) {
  return (
    <div className="relative mx-auto w-[268px] rounded-[38px] border border-white/12 bg-[#0b0b10] p-2.5 shadow-[0_30px_80px_-40px_rgba(0,0,0,1)]">
      <div className="relative h-[520px] overflow-hidden rounded-[30px] bg-[#08080c]">
        <span className="absolute top-2 left-1/2 z-20 h-4 w-20 -translate-x-1/2 rounded-full bg-black" />
        <div className="h-full w-full overflow-y-auto overscroll-contain pt-7">{children}</div>
        <span className="pointer-events-none absolute inset-x-6 bottom-1.5 z-20 h-1 rounded-full bg-white/25" />
      </div>
      <span className="pointer-events-none absolute inset-0 rounded-[38px]" style={{ boxShadow: `inset 0 0 0 1px ${accent}22` }} />
    </div>
  );
}

export function Pill({
  children,
  tone = "neutral",
  accent,
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "good" | "warn" | "bad";
  accent?: string;
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: "border-white/10 bg-white/[0.04] text-metal",
    good: "border-[#35d6c4]/30 bg-[#35d6c4]/10 text-[#35d6c4]",
    warn: "border-[#ffb877]/30 bg-[#ffb877]/10 text-[#ffb877]",
    bad: "border-[#ff6b5a]/30 bg-[#ff6b5a]/10 text-[#ff6b5a]",
    accent: "border-white/10 bg-white/[0.04]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[8.5px] tracking-[0.16em] uppercase",
        tones[tone],
        className,
      )}
      style={tone === "accent" ? { color: accent, borderColor: `${accent}44`, background: `${accent}14` } : undefined}
    >
      {children}
    </span>
  );
}

export function Panel({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-xl border border-white/8 bg-white/[0.025] p-3.5", className)}>
      {(title || action) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {title && <p className="font-mono text-[8.5px] tracking-[0.24em] text-metal uppercase">{title}</p>}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function StatTile({
  label,
  value,
  delta,
  accent = "#ff5a1f",
  prefix,
  suffix,
  decimals,
}: {
  label: string;
  value: number;
  delta?: string;
  accent?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3.5">
      <p className="font-mono text-[8.5px] tracking-[0.22em] text-metal uppercase">{label}</p>
      <p className="mt-2 font-display text-[1.35rem] font-bold text-warm">
        <Counter value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
      </p>
      {delta && (
        <p className="mt-1 font-mono text-[9px] tracking-wide" style={{ color: accent }}>
          {delta}
        </p>
      )}
    </div>
  );
}

/** Animated horizontal bar rows. */
export function BarRows({
  rows,
  accent = "#ff5a1f",
}: {
  rows: { label: string; value: number; display?: string; color?: string }[];
  accent?: string;
}) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <div className="space-y-2.5">
      {rows.map((r, i) => (
        <div key={r.label}>
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.14em] text-metal uppercase">
            <span className="truncate">{r.label}</span>
            <span className="text-warm/85">{r.display ?? r.value}</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/6">
            <motion.div
              className="h-full rounded-full"
              style={{ background: r.color ?? accent }}
              initial={{ width: 0 }}
              whileInView={{ width: `${(r.value / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Vertical column chart that draws from its baseline. */
export function ColumnChart({
  data,
  accent = "#ff5a1f",
  height = 120,
  labels = true,
}: {
  data: { label: string; value: number }[];
  accent?: string;
  height?: number;
  labels?: boolean;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div>
      <div className="flex items-end gap-1.5" style={{ height }}>
        {data.map((d, i) => (
          <div key={d.label} className="group flex h-full flex-1 flex-col justify-end gap-1.5">
            <motion.div
              className="relative w-full rounded-t-[3px]"
              style={{
                background: `linear-gradient(to top, ${accent}33, ${accent})`,
              }}
              initial={{ height: 0 }}
              whileInView={{ height: `${(d.value / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 rounded bg-black/85 px-1.5 py-0.5 font-mono text-[8px] whitespace-nowrap text-warm opacity-0 transition-opacity group-hover:opacity-100">
                {d.value.toLocaleString()}
              </span>
            </motion.div>
          </div>
        ))}
      </div>
      {labels && (
        <div className="mt-2 flex gap-1.5">
          {data.map((d) => (
            <span key={d.label} className="flex-1 text-center font-mono text-[8px] tracking-wide text-steel uppercase">
              {d.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** SVG area chart with a self-drawing stroke. */
export function AreaChart({
  points,
  accent = "#35d6c4",
  height = 130,
}: {
  points: number[];
  accent?: string;
  height?: number;
}) {
  const w = 320;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = max - min || 1;
  const step = w / (points.length - 1);
  const coords = points.map((p, i) => [i * step, height - 12 - ((p - min) / span) * (height - 30)] as const);
  const line = coords.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${w} ${height} L0 ${height} Z`;
  const gid = `grad-${accent.replace("#", "")}`;

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className="h-full w-full" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={w} y1={height * g} y2={height * g} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      ))}
      <motion.path d={area} fill={`url(#${gid})`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }} />
      <motion.path
        d={line}
        fill="none"
        stroke={accent}
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      />
      {coords.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === coords.length - 1 ? 3 : 1.6} fill={accent} opacity={i === coords.length - 1 ? 1 : 0.5} />
      ))}
    </svg>
  );
}

/** SVG donut with sweeping segments. */
export function Donut({
  segments,
  size = 132,
  centerLabel,
  centerValue,
}: {
  segments: { label: string; value: number; color: string }[];
  size?: number;
  centerLabel?: string;
  centerValue?: string;
}) {
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  const r = size / 2 - 12;
  const c = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        {segments.map((s, i) => {
          const len = (s.value / total) * c;
          const el = (
            <motion.circle
              key={s.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="10"
              strokeLinecap="butt"
              strokeDasharray={`${len} ${c - len}`}
              initial={{ strokeDashoffset: -offset, opacity: 0 }}
              whileInView={{ strokeDashoffset: -offset, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="font-display text-lg font-bold text-warm">{centerValue}</p>
          <p className="font-mono text-[8px] tracking-[0.2em] text-metal uppercase">{centerLabel}</p>
        </div>
      </div>
    </div>
  );
}

/** Segmented control used inside demos. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  accent = "#ff5a1f",
  className,
}: {
  options: { key: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  accent?: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className={cn("inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1", className)}>
      {options.map((o) => {
        const active = o.key === value;
        return (
          <button
            key={o.key}
            type="button"
            onClick={() => onChange(o.key)}
            className={cn(
              "relative cursor-pointer rounded-full px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] uppercase transition-colors",
              active ? "text-void" : "text-metal hover:text-warm",
            )}
          >
            {active && (
              <motion.span layoutId={`seg-${uid}`} className="absolute inset-0 rounded-full" style={{ background: accent }} transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <span className="relative z-10">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function DemoNotice({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 text-[0.76rem] leading-relaxed text-metal">
      <span className="font-mono text-[8.5px] tracking-[0.24em] text-flame uppercase">Simulated · </span>
      {children}
    </p>
  );
}
