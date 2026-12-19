"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AreaChart, Pill } from "@/components/demos/kit";
import type { DemoKey } from "@/data/projects";

/** Compact mobile-first renderings of each concept product, shown inside a phone frame. */
export default function MobileScreen({ demo }: { demo: DemoKey }) {
  const label = "font-mono text-[7.5px] tracking-[0.2em] uppercase";

  if (demo === "nexora")
    return (
      <div className="flex h-full flex-col bg-[#07070d] px-3 pb-3">
        <div className="flex items-center gap-2 border-b border-white/8 py-3">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#8b7dff]/18 text-[#8b7dff]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="2.4" />
              <path d="M6 7.4 10 10.6M18 7.4 14 10.6M6 16.6 10 13.4M18 16.6 14 13.4" />
            </svg>
          </span>
          <div>
            <p className="text-[0.72rem] font-bold text-warm">Nexora assistant</p>
            <p className={`${label} text-[#35d6c4]`}>online · grounded</p>
          </div>
        </div>
        <div className="flex-1 space-y-2.5 py-3">
          <div className="max-w-[85%] rounded-2xl rounded-bl-sm border border-white/8 bg-white/[0.04] px-3 py-2 text-[0.7rem] leading-relaxed text-warm/85">
            Order #48219 is out for delivery. Reply drafted for the customer — approve to send.
          </div>
          <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-[#8b7dff]/20 px-3 py-2 text-[0.7rem] text-warm">
            Approve it, then qualify the new lead.
          </div>
          <div className="max-w-[90%] rounded-2xl rounded-bl-sm border border-white/8 bg-white/[0.04] px-3 py-2">
            <p className="text-[0.7rem] leading-relaxed text-warm/85">Sent. Lead scored 84/100 — routed to sales.</p>
            <div className="mt-2 space-y-1">
              {["Classify", "Enrich", "Score", "Route"].map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.25 }}
                  className="flex items-center gap-2"
                >
                  <span className="h-1 w-1 rounded-full bg-[#35d6c4]" />
                  <span className={`${label} text-metal`}>{s}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-2">
          <span className="flex-1 text-[0.7rem] text-steel">Ask the agent…</span>
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#8b7dff] text-[0.6rem] text-void">→</span>
        </div>
      </div>
    );

  if (demo === "velocity")
    return (
      <div className="flex h-full flex-col bg-[#0b0b0f]">
        <div className="relative h-52 shrink-0">
          <Image src="/images/projects/velocity.svg" alt="Aurora One headphones" fill sizes="260px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-transparent to-transparent" />
          <span className="absolute top-3 left-3">
            <Pill accent="#ff5a1f" tone="accent">Reference series</Pill>
          </span>
        </div>
        <div className="flex-1 px-3.5 pt-3">
          <p className={`${label} text-steel`}>Audio · over-ear</p>
          <h4 className="mt-1.5 font-display text-[1.1rem] font-bold tracking-tight text-warm uppercase">Aurora One</h4>
          <p className="mt-2 text-[0.72rem] leading-relaxed text-metal">
            Machined aluminium, lambskin pads, 42-hour battery and adaptive cancellation.
          </p>
          <div className="mt-3 flex gap-1.5">
            {["Graphite", "Ember", "Champagne"].map((f, i) => (
              <span
                key={f}
                className={`rounded-full border px-2.5 py-1 ${label} ${i === 0 ? "border-flame text-flame" : "border-white/12 text-metal"}`}
              >
                {f}
              </span>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-1.5">
            {[
              { k: "Driver", v: "40mm Be" },
              { k: "Battery", v: "42h" },
              { k: "Weight", v: "268g" },
              { k: "Codec", v: "LDAC" },
            ].map((s) => (
              <div key={s.k} className="rounded-lg border border-white/8 bg-white/[0.025] px-2.5 py-2">
                <p className={`${label} text-steel`}>{s.k}</p>
                <p className="mt-0.5 text-[0.72rem] text-warm">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="sticky bottom-0 flex items-center gap-2 border-t border-white/8 bg-[#0b0b0f] px-3.5 py-3">
          <span className="font-display text-[1rem] font-bold text-flame">$549</span>
          <span className="ml-auto rounded-full bg-flame px-4 py-2.5 text-[0.66rem] font-bold tracking-[0.16em] text-void uppercase">
            Add to cart
          </span>
        </div>
      </div>
    );

  if (demo === "orbit")
    return (
      <div className="h-full bg-[#080b0c] px-3 py-3">
        <div className="flex items-center justify-between">
          <div>
            <p className={`${label} text-metal`}>Cash position</p>
            <p className="font-display text-[1.5rem] font-bold text-warm">$2.84M</p>
          </div>
          <Pill tone="good">▲ 12.4%</Pill>
        </div>
        <div className="mt-3 h-28 rounded-xl border border-white/8 bg-white/[0.025] p-2">
          <AreaChart points={[388, 402, 431, 419, 462, 488, 471, 512, 549, 531, 578, 604]} accent="#35d6c4" height={92} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { k: "Runway", v: "18 mo", c: "#35d6c4" },
            { k: "Burn", v: "$158k", c: "#d98a6a" },
            { k: "Inflow", v: "$486k", c: "#35d6c4" },
            { k: "Receivables", v: "$92k", c: "#ffb877" },
          ].map((x) => (
            <div key={x.k} className="rounded-xl border border-white/8 bg-white/[0.025] p-2.5">
              <p className={`${label} text-metal`}>{x.k}</p>
              <p className="mt-1 font-display text-[0.95rem] font-bold" style={{ color: x.c }}>
                {x.v}
              </p>
            </div>
          ))}
        </div>
        <p className={`mt-3 ${label} text-steel`}>Recent ledger</p>
        <ul className="mt-1.5 space-y-1.5">
          {[
            { p: "Acme Logistics", a: "+$28,400", pos: true },
            { p: "Payroll — Feb", a: "−$96,240", pos: false },
            { p: "Northwind Cloud", a: "−$4,218", pos: false },
          ].map((r) => (
            <li key={r.p} className="flex items-center justify-between rounded-lg border border-white/6 bg-white/[0.02] px-2.5 py-2">
              <span className="text-[0.72rem] text-warm/85">{r.p}</span>
              <span className={`font-mono text-[0.7rem] ${r.pos ? "text-[#35d6c4]" : "text-warm/70"}`}>{r.a}</span>
            </li>
          ))}
        </ul>
      </div>
    );

  if (demo === "estatiq")
    return (
      <div className="h-full bg-[#0c0b0a] px-3 py-3">
        <p className="font-display text-[1rem] font-bold tracking-tight text-warm">Residences near you</p>
        <div className="mt-2 flex gap-1.5 overflow-hidden">
          {["Any price", "Villa", "4+ beds", "Ocean"].map((f, i) => (
            <span key={f} className={`shrink-0 rounded-full border px-2.5 py-1 ${label} ${i === 0 ? "border-[#e7c9a3] text-[#e7c9a3]" : "border-white/12 text-metal"}`}>
              {f}
            </span>
          ))}
        </div>
        <div className="mt-3 space-y-2.5">
          {[
            { n: "Casa Meridian", l: "Amalfi Coast", p: "$4.85M", img: true },
            { n: "Villa Solene", l: "Mykonos", p: "$3.60M", img: false },
          ].map((c, i) => (
            <div key={c.n} className="overflow-hidden rounded-2xl border border-white/8 bg-[#100f0e]">
              <div className="relative h-24">
                {c.img ? (
                  <Image src="/images/projects/estatiq.svg" alt={c.n} fill sizes="240px" className="object-cover" />
                ) : (
                  <div className="h-full w-full bg-[linear-gradient(140deg,#2a2724,#0c0b0a_60%)]">
                    <svg viewBox="0 0 200 90" className="h-full w-full" aria-hidden>
                      <rect x="20" y="38" width="70" height="42" fill="#141319" />
                      <rect x="28" y="46" width="24" height="14" fill="#e7c9a3" opacity="0.55" />
                      <rect x="100" y="26" width="60" height="54" fill="#111118" />
                      <rect x="108" y="34" width="44" height="18" fill="#e7c9a3" opacity="0.35" />
                    </svg>
                  </div>
                )}
                <span className="absolute bottom-2 left-2">
                  <Pill className="bg-black/60 backdrop-blur">{i === 0 ? "New this week" : "Rental yield 6.2%"}</Pill>
                </span>
              </div>
              <div className="flex items-start justify-between gap-2 p-3">
                <div>
                  <p className="text-[0.82rem] font-bold text-warm">{c.n}</p>
                  <p className={`${label} text-steel`}>{c.l}</p>
                </div>
                <span className="font-display text-[0.85rem] font-bold text-[#e7c9a3]">{c.p}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );

  if (demo === "medora")
    return (
      <div className="h-full px-3 py-3" style={{ background: "#f7f5f2", color: "#1d2321" }}>
        <p className={`${label}`} style={{ color: "#6c7570" }}>Cardiology · video consult</p>
        <h4 className="mt-1.5 font-display text-[1.05rem] font-bold">Choose a time</h4>
        <div className="mt-3 flex gap-1.5">
          {["Mon 14", "Tue 15", "Wed 16", "Thu 17"].map((d, i) => (
            <span
              key={d}
              className="flex-1 rounded-lg border py-1.5 text-center text-[0.66rem] font-semibold"
              style={{ borderColor: i === 1 ? "#2f8f7d" : "rgba(0,0,0,0.12)", background: i === 1 ? "#2f8f7d" : "#fff", color: i === 1 ? "#fff" : "#4a534e" }}
            >
              {d}
            </span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {["09:00", "09:45", "10:30", "11:15", "14:00", "15:30"].map((s, i) => (
            <span
              key={s}
              className="rounded-lg border py-2 text-center font-mono text-[0.68rem]"
              style={{
                borderColor: i === 4 ? "#2f8f7d" : "rgba(0,0,0,0.1)",
                background: i === 4 ? "#2f8f7d" : "#fff",
                color: i === 4 ? "#fff" : i === 2 ? "#b9bfbb" : "#1d2321",
              }}
            >
              {s}
            </span>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border p-3" style={{ borderColor: "rgba(0,0,0,0.1)", background: "#fff" }}>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full font-display text-[0.75rem] font-bold text-white" style={{ background: "#2f8f7d" }}>
              IO
            </span>
            <div>
              <p className="text-[0.8rem] font-bold">Dr. Iman Okafor</p>
              <p className={`${label}`} style={{ color: "#6c7570" }}>Consultant cardiologist</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t pt-2.5" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
            <span className="text-[0.72rem]" style={{ color: "#6c7570" }}>Tue 15 · 14:00 · 30 min</span>
            <span className="text-[0.78rem] font-bold" style={{ color: "#2f8f7d" }}>$120</span>
          </div>
        </div>
        <span className="mt-3 block rounded-full py-3 text-center text-[0.68rem] font-bold tracking-[0.16em] text-white uppercase" style={{ background: "#2f8f7d" }}>
          Confirm appointment
        </span>
      </div>
    );

  if (demo === "growthpilot")
    return (
      <div className="h-full bg-[#101014] px-3 py-3">
        <div className="grid grid-cols-2 gap-2">
          {[
            { k: "Spend", v: "$20.6k", c: "#ffb877" },
            { k: "Leads", v: "1,051", c: "#ff5a1f" },
            { k: "ROAS", v: "5.4×", c: "#35d6c4" },
            { k: "CAC", v: "$279", c: "#9aa0ac" },
          ].map((x) => (
            <div key={x.k} className="rounded-xl border border-white/8 bg-white/[0.025] p-2.5">
              <p className={`${label} text-metal`}>{x.k}</p>
              <p className="mt-1 font-display text-[1.05rem] font-bold" style={{ color: x.c }}>
                {x.v}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-white/8 bg-white/[0.025] p-2.5">
          <p className={`${label} text-metal`}>Revenue trend</p>
          <div className="mt-2 flex h-20 items-end gap-1.5">
            {[41, 47, 43, 58, 53, 67].map((v, i) => (
              <motion.span
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${v}%` }}
                transition={{ delay: i * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 rounded-t-[3px] bg-gradient-to-t from-flame/25 to-flame"
              />
            ))}
          </div>
        </div>
        <div className="mt-3 rounded-xl border border-white/8 bg-white/[0.025] p-2.5">
          <p className={`${label} text-metal`}>Funnel</p>
          <ul className="mt-2 space-y-1.5">
            {[
              { s: "Sessions", w: 100 },
              { s: "Engaged", w: 44 },
              { s: "Leads", w: 22 },
              { s: "Won", w: 8 },
            ].map((f) => (
              <li key={f.s} className="flex items-center gap-2">
                <span className="w-14 shrink-0 text-[0.66rem] text-metal">{f.s}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/6">
                  <motion.span initial={{ width: 0 }} animate={{ width: `${f.w}%` }} transition={{ duration: 0.9 }} className="block h-full rounded-full bg-flame/80" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );

  return (
    <div className="h-full bg-[#0a0a0e] px-3 py-3">
      <div className="flex items-center justify-between">
        <p className="font-display text-[0.95rem] font-bold text-warm">Pipeline</p>
        <span className="rounded-full bg-[#ff8a3d] px-2.5 py-1 text-[0.6rem] font-bold tracking-[0.14em] text-void uppercase">+ Deal</span>
      </div>
      <div className="mt-2 flex gap-1.5">
        {["New", "Qualified", "Proposal", "Won"].map((s, i) => (
          <span key={s} className={`rounded-full px-2.5 py-1 ${label} ${i === 2 ? "bg-[#ff8a3d] text-void" : "bg-white/6 text-metal"}`}>
            {s}
          </span>
        ))}
      </div>
      <div className="mt-3 space-y-2">
        {[
          { c: "Northwind Cloud", v: "$46,000", t: "Proposal · 9d", a: "#ff8a3d" },
          { c: "Halden Group", v: "$32,000", t: "Qualified · 6d", a: "#ffb877" },
          { c: "Kestrel Media", v: "$27,400", t: "Negotiation · 12d", a: "#8b7dff" },
          { c: "Fenwick Labs", v: "$58,000", t: "Won · onboarding", a: "#35d6c4" },
        ].map((d, i) => (
          <motion.div
            key={d.c}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12, duration: 0.5 }}
            className="rounded-xl border border-white/8 bg-[#12121a] p-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[0.78rem] font-semibold text-warm">{d.c}</p>
                <p className={`${label} text-steel`}>{d.t}</p>
              </div>
              <span className="font-mono text-[0.74rem]" style={{ color: d.a }}>
                {d.v}
              </span>
            </div>
            <span className="mt-2 block h-0.5 w-10 rounded-full" style={{ background: d.a }} />
          </motion.div>
        ))}
      </div>
      <p className={`mt-3 ${label} text-steel`}>Swipe a card to advance its stage</p>
    </div>
  );
}
