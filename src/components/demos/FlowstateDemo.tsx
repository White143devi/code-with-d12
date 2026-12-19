"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { DemoWindow, Panel, Pill } from "@/components/demos/kit";
import { IconBolt, IconClose, IconPlus, IconUsers } from "@/components/ui/Icons";
import { currency } from "@/lib/utils";

type StageId = "new" | "qualified" | "proposal" | "negotiation" | "won";

type Deal = {
  id: string;
  company: string;
  contact: string;
  owner: string;
  value: number;
  age: number;
  tag: string;
  tasks: string[];
};

const STAGES: { id: StageId; label: string; accent: string }[] = [
  { id: "new", label: "New lead", accent: "#9aa0ac" },
  { id: "qualified", label: "Qualified", accent: "#ffb877" },
  { id: "proposal", label: "Proposal sent", accent: "#ff8a3d" },
  { id: "negotiation", label: "Negotiation", accent: "#8b7dff" },
  { id: "won", label: "Won", accent: "#35d6c4" },
];

const INITIAL: Record<StageId, Deal[]> = {
  new: [
    { id: "d-101", company: "Larkspur Retail", contact: "Nadia Reyes", owner: "JD", value: 8400, age: 1, tag: "Inbound", tasks: ["Send intro email", "Book discovery call"] },
    { id: "d-102", company: "Orbital Freight", contact: "Marcus Vane", owner: "SA", value: 14200, age: 3, tag: "Referral", tasks: ["Qualify budget", "Add to sequence"] },
  ],
  qualified: [
    { id: "d-103", company: "Halden Group", contact: "Priya Raman", owner: "JD", value: 32000, age: 6, tag: "Enterprise", tasks: ["Map stakeholders", "Draft scope"] },
    { id: "d-104", company: "Vireo Health", contact: "Tom Aldridge", owner: "MK", value: 18500, age: 4, tag: "Mid-market", tasks: ["Compliance questionnaire"] },
  ],
  proposal: [
    { id: "d-105", company: "Northwind Cloud", contact: "Elena Fischer", owner: "SA", value: 46000, age: 9, tag: "Platform", tasks: ["Send proposal v2", "Schedule review"] },
  ],
  negotiation: [
    { id: "d-106", company: "Kestrel Media", contact: "Owen Blake", owner: "JD", value: 27400, age: 12, tag: "Retainer", tasks: ["Agree payment terms", "Legal review"] },
    { id: "d-107", company: "Solene Studio", contact: "Amara Diallo", owner: "MK", value: 12900, age: 7, tag: "Project", tasks: ["Confirm timeline"] },
  ],
  won: [
    { id: "d-108", company: "Fenwick Labs", contact: "Rhea Kapoor", owner: "SA", value: 58000, age: 21, tag: "SaaS build", tasks: ["Kickoff scheduled", "Onboarding pack"] },
  ],
};

const RULES = [
  { id: "r1", label: "Idle 3 days in New lead", action: "Send nudge + assign owner", stage: "new" as StageId },
  { id: "r2", label: "Enters Proposal sent", action: "Create follow-up task in 2 days", stage: "proposal" as StageId },
  { id: "r3", label: "Enters Negotiation", action: "Notify account lead on WhatsApp", stage: "negotiation" as StageId },
  { id: "r4", label: "Marked Won", action: "Trigger onboarding sequence", stage: "won" as StageId },
];

export default function FlowstateDemo() {
  const [board, setBoard] = useState<Record<StageId, Deal[]>>(INITIAL);
  const [enabled, setEnabled] = useState<string[]>(["r1", "r2", "r4"]);
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<StageId | null>(null);
  const [selected, setSelected] = useState<Deal | null>(null);
  const [fired, setFired] = useState<string | null>(null);
  const [feed, setFeed] = useState<{ id: number; text: string; tone: "move" | "auto" | "add" }[]>([
    { id: 1, text: "Fenwick Labs moved to Won — onboarding sequence started", tone: "auto" },
    { id: 2, text: "Northwind Cloud proposal v2 attached by S. Ahmed", tone: "move" },
  ]);

  const totals = useMemo(() => {
    const open = ["new", "qualified", "proposal", "negotiation"].reduce(
      (sum, s) => sum + board[s as StageId].reduce((a, d) => a + d.value, 0),
      0,
    );
    const won = board.won.reduce((a, d) => a + d.value, 0);
    const deals = STAGES.reduce((n, s) => n + board[s.id].length, 0);
    const winRate = deals ? Math.round((board.won.length / deals) * 100) : 0;
    return { open, won, deals, winRate };
  }, [board]);

  function push(text: string, tone: "move" | "auto" | "add") {
    setFeed((f) => [{ id: Date.now() + Math.random(), text, tone }, ...f].slice(0, 6));
  }

  function move(dealId: string, to: StageId) {
    const from = (Object.keys(board) as StageId[]).find((s) => board[s].some((d) => d.id === dealId));
    if (!from || from === to) {
      setOver(null);
      setDragging(null);
      return;
    }
    const deal = board[from].find((d) => d.id === dealId)!;
    setBoard((b) => ({
      ...b,
      [from]: b[from].filter((d) => d.id !== dealId),
      [to]: [{ ...deal, age: deal.age + 1 }, ...b[to]],
    }));
    push(`${deal.company} moved to ${STAGES.find((s) => s.id === to)?.label}`, "move");

    const rule = RULES.find((r) => r.stage === to && enabled.includes(r.id));
    if (rule) {
      setFired(rule.id);
      window.setTimeout(() => setFired(null), 1800);
      push(`Automation: ${rule.label} → ${rule.action}`, "auto");
    }
    setOver(null);
    setDragging(null);
    if (selected?.id === dealId) setSelected({ ...deal, age: deal.age + 1 });
  }

  function addDeal() {
    const id = `d-${Math.floor(Math.random() * 900 + 200)}`;
    const names = ["Aster Logistics", "Bellwether Co", "Corvid Analytics", "Dune & Co", "Ember Fintech"];
    const deal: Deal = {
      id,
      company: names[Math.floor(Math.random() * names.length)],
      contact: "New contact",
      owner: ["JD", "SA", "MK"][Math.floor(Math.random() * 3)],
      value: Math.round((6000 + Math.random() * 40000) / 100) * 100,
      age: 0,
      tag: "Captured",
      tasks: ["Enrich record", "Send qualification email"],
    };
    setBoard((b) => ({ ...b, new: [deal, ...b.new] }));
    push(`${deal.company} captured into New lead`, "add");
  }

  return (
    <DemoWindow url="flowstate.app/pipeline" accent="#ff8a3d" badge="Drag the cards">
      <div className="min-h-[560px] bg-[#0a0a0e]">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/6 px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#ff8a3d]/15 font-display text-[0.8rem] font-bold text-[#ff8a3d]">F</span>
            <div>
              <p className="font-display text-[0.9rem] font-bold text-warm">Flowstate CRM</p>
              <p className="font-mono text-[8px] tracking-[0.2em] text-metal uppercase">Q1 revenue pipeline</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-3 rounded-full border border-white/10 px-3.5 py-1.5">
              <span className="font-mono text-[8px] tracking-[0.16em] text-steel uppercase">Open</span>
              <motion.span key={totals.open} initial={{ opacity: 0.3, y: -4 }} animate={{ opacity: 1, y: 0 }} className="font-mono text-[0.8rem] text-[#ff8a3d]">
                {currency(totals.open)}
              </motion.span>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-white/10 px-3.5 py-1.5">
              <span className="font-mono text-[8px] tracking-[0.16em] text-steel uppercase">Won</span>
              <motion.span key={totals.won} initial={{ opacity: 0.3, y: -4 }} animate={{ opacity: 1, y: 0 }} className="font-mono text-[0.8rem] text-[#35d6c4]">
                {currency(totals.won)}
              </motion.span>
            </div>
            <button
              type="button"
              onClick={addDeal}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#ff8a3d] px-4 py-2 text-[0.7rem] font-bold tracking-[0.14em] text-void uppercase transition-transform hover:scale-105"
            >
              <IconPlus className="h-3.5 w-3.5" /> New deal
            </button>
          </div>
        </div>

        <div className="grid gap-3 p-4 lg:grid-cols-[1fr_240px]">
          {/* Board */}
          <div className="overflow-x-auto">
            <div className="flex min-w-[720px] gap-3">
              {STAGES.map((stage) => {
                const deals = board[stage.id];
                const value = deals.reduce((a, d) => a + d.value, 0);
                const isOver = over === stage.id;
                return (
                  <div
                    key={stage.id}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setOver(stage.id);
                    }}
                    onDragLeave={() => setOver((o) => (o === stage.id ? null : o))}
                    onDrop={(e) => {
                      e.preventDefault();
                      const id = e.dataTransfer.getData("text/plain") || dragging;
                      if (id) move(id, stage.id);
                    }}
                    className={`flex-1 rounded-xl border p-2.5 transition-all duration-300 ${
                      isOver ? "border-[#ff8a3d]/70 bg-[#ff8a3d]/8" : "border-white/8 bg-white/[0.02]"
                    }`}
                  >
                    <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
                      <span className="flex items-center gap-2">
                        <i className="h-1.5 w-1.5 rounded-full" style={{ background: stage.accent }} />
                        <span className="font-mono text-[8.5px] tracking-[0.18em] text-warm/85 uppercase">{stage.label}</span>
                      </span>
                      <span className="font-mono text-[8.5px] text-steel">{deals.length}</span>
                    </div>
                    <p className="mb-2.5 px-1 font-mono text-[9px] text-metal">{currency(value)}</p>

                    <div className="space-y-2">
                      <AnimatePresence initial={false}>
                        {deals.map((d) => (
                          <motion.div
                            key={d.id}
                            layoutId={d.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: dragging === d.id ? 0.6 : 1, y: 0, rotate: dragging === d.id ? -1.8 : 0 }}
                            exit={{ opacity: 0, scale: 0.94 }}
                            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                          >
                          <div
                            draggable
                            onDragStart={(e) => {
                              e.dataTransfer.setData("text/plain", d.id);
                              e.dataTransfer.effectAllowed = "move";
                              setDragging(d.id);
                            }}
                            onDragEnd={() => {
                              setDragging(null);
                              setOver(null);
                            }}
                            onClick={() => setSelected(d)}
                            className="group cursor-grab rounded-lg border border-white/8 bg-[#12121a] p-2.5 transition-colors hover:border-[#ff8a3d]/45 active:cursor-grabbing"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-[0.78rem] leading-tight font-semibold text-warm">{d.company}</p>
                              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/8 font-mono text-[7.5px] text-metal">
                                {d.owner}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-[0.7rem] text-metal">{d.contact}</p>
                            <div className="mt-2 flex items-center justify-between gap-2">
                              <span className="font-mono text-[0.76rem] text-[#ff8a3d]">{currency(d.value)}</span>
                              <span className="font-mono text-[7.5px] tracking-[0.12em] text-steel uppercase">{d.age}d</span>
                            </div>
                          </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      {deals.length === 0 && (
                        <div className="rounded-lg border border-dashed border-white/10 py-6 text-center font-mono text-[8px] tracking-[0.18em] text-steel uppercase">
                          Drop here
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Side rail */}
          <div className="space-y-3">
            <Panel title="Automation rules">
              <ul className="space-y-2">
                {RULES.map((r) => {
                  const on = enabled.includes(r.id);
                  return (
                    <motion.li
                      key={r.id}
                      animate={fired === r.id ? { borderColor: ["rgba(255,255,255,0.08)", "rgba(255,138,61,0.9)", "rgba(255,255,255,0.08)"] } : {}}
                      transition={{ duration: 1.6 }}
                      className="rounded-lg border border-white/8 bg-white/[0.025] p-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="flex items-center gap-1.5 text-[0.74rem] font-semibold text-warm">
                            <IconBolt className={`h-3 w-3 shrink-0 ${on ? "text-[#ff8a3d]" : "text-steel"}`} />
                            {r.label}
                          </p>
                          <p className="mt-1 text-[0.68rem] leading-snug text-metal">{r.action}</p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={on}
                          aria-label={`Toggle rule ${r.label}`}
                          onClick={() => setEnabled((e) => (on ? e.filter((x) => x !== r.id) : [...e, r.id]))}
                          className={`relative h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors ${on ? "bg-[#ff8a3d]" : "bg-white/12"}`}
                        >
                          <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${on ? "left-4.5" : "left-0.5"}`} />
                        </button>
                      </div>
                    </motion.li>
                  );
                })}
              </ul>
            </Panel>

            <Panel title="Activity" action={<Pill tone="accent" accent="#ff8a3d">live</Pill>}>
              <ul className="space-y-2">
                <AnimatePresence initial={false}>
                  {feed.map((f) => (
                    <motion.li
                      key={f.id}
                      layout
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-start gap-2 text-[0.72rem] leading-snug text-metal"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: f.tone === "auto" ? "#ff8a3d" : f.tone === "add" ? "#35d6c4" : "#9aa0ac" }}
                      />
                      {f.text}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </Panel>

            <Panel title="Forecast">
              <dl className="space-y-2 font-mono text-[0.75rem]">
                {[
                  { k: "Deals in play", v: String(totals.deals) },
                  { k: "Win rate", v: `${totals.winRate}%` },
                  { k: "Weighted forecast", v: currency(Math.round(totals.open * 0.42 + totals.won)) },
                  { k: "Avg cycle", v: "18 days" },
                ].map((row) => (
                  <div key={row.k} className="flex items-center justify-between border-b border-white/5 pb-1.5">
                    <dt className="text-steel">{row.k}</dt>
                    <dd className="text-warm/90">{row.v}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          </div>
        </div>

        {/* Deal inspector */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 flex items-center justify-end bg-black/70 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 40, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="h-full w-full max-w-[340px] overflow-y-auto border-l border-white/10 bg-[#0d0d12] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[8.5px] tracking-[0.2em] text-[#ff8a3d] uppercase">{selected.tag}</p>
                    <h3 className="mt-2 font-display text-[1.35rem] font-bold text-warm">{selected.company}</h3>
                    <p className="mt-1 text-[0.82rem] text-metal">{selected.contact}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close deal inspector"
                    className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full border border-white/12 text-metal hover:text-flame"
                  >
                    <IconClose className="h-4 w-4" />
                  </button>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/8 bg-white/6">
                  {[
                    { k: "Value", v: currency(selected.value) },
                    { k: "Age", v: `${selected.age} days` },
                    { k: "Owner", v: selected.owner },
                    { k: "Stage", v: STAGES.find((s) => board[s.id].some((d) => d.id === selected.id))?.label ?? "—" },
                  ].map((row) => (
                    <div key={row.k} className="bg-[#0d0d12] px-3 py-2.5">
                      <dt className="font-mono text-[8px] tracking-[0.18em] text-steel uppercase">{row.k}</dt>
                      <dd className="mt-1 text-[0.82rem] text-warm">{row.v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  {(() => {
                    const currentStage = STAGES.find((s) => board[s.id].some((d) => d.id === selected.id));
                    const idx = currentStage ? STAGES.findIndex((s) => s.id === currentStage.id) : -1;
                    const nextStage = idx >= 0 && idx < STAGES.length - 1 ? STAGES[idx + 1] : null;
                    if (!nextStage)
                      return (
                        <span className="rounded-full border border-[#35d6c4]/40 bg-[#35d6c4]/10 px-4 py-2 font-mono text-[8.5px] tracking-[0.18em] text-[#35d6c4] uppercase">
                          Stage complete
                        </span>
                      );
                    return (
                      <button
                        type="button"
                        onClick={() => {
                          move(selected.id, nextStage.id);
                          setSelected(null);
                        }}
                        className="cursor-pointer rounded-full bg-[#ff8a3d] px-4 py-2 text-[0.68rem] font-bold tracking-[0.16em] text-void uppercase transition-transform hover:scale-[1.03]"
                      >
                        Advance to {nextStage.label}
                      </button>
                    );
                  })()}
                  <span className="rounded-full border border-white/12 px-4 py-2 font-mono text-[8.5px] tracking-[0.16em] text-steel uppercase lg:hidden">
                    Tap to advance · drag on desktop
                  </span>
                </div>

                <p className="mt-5 font-mono text-[8.5px] tracking-[0.22em] text-metal uppercase">Open tasks</p>
                <ul className="mt-2.5 space-y-2">
                  {selected.tasks.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 rounded-lg border border-white/8 bg-white/[0.025] px-3 py-2.5 text-[0.78rem] text-warm/85">
                      <span className="mt-1 h-3 w-3 shrink-0 rounded-[4px] border border-white/25" />
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.025] p-3.5">
                  <p className="flex items-center gap-2 font-mono text-[8.5px] tracking-[0.2em] text-metal uppercase">
                    <IconUsers className="h-3.5 w-3.5 text-[#ff8a3d]" /> Email thread
                  </p>
                  <div className="mt-2.5 space-y-2 text-[0.74rem] text-metal">
                    <p className="rounded-lg bg-white/[0.04] p-2.5 text-warm/85">
                      “Thanks for the scope — can we move the kickoff to the first week of next month?”
                    </p>
                    <p className="rounded-lg border border-[#ff8a3d]/25 bg-[#ff8a3d]/8 p-2.5 text-warm/85">
                      Draft queued: proposes two kickoff windows and attaches the revised timeline.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DemoWindow>
  );
}
