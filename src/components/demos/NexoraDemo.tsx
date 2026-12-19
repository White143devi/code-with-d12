"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { DemoWindow, Panel, Pill, StatTile } from "@/components/demos/kit";
import { IconArrow, IconBolt, IconCheck, IconNeural } from "@/components/ui/Icons";
import ParticleField from "@/components/hero/ParticleField";

type Msg = { id: number; from: "user" | "agent"; text: string; meta?: string };

const AGENTS = [
  { name: "Support Agent", state: "Active", load: 62 },
  { name: "Sales Qualifier", state: "Active", load: 41 },
  { name: "Email Drafter", state: "Standby", load: 12 },
  { name: "Knowledge Index", state: "Synced", load: 88 },
];

const SUGGESTIONS = ["Where is my order?", "Qualify this lead", "Draft a follow-up email", "What does the Pro plan include?"];

const WORKFLOWS: Record<string, { label: string; steps: string[] }> = {
  lead: {
    label: "Lead qualification chain",
    steps: ["Classify intent", "Enrich from CRM", "Score fit & urgency", "Route to sales", "Start nurture sequence"],
  },
  support: {
    label: "Support resolution chain",
    steps: ["Match knowledge base", "Verify order status", "Draft grounded reply", "Flag for human review"],
  },
  email: {
    label: "Email assistance chain",
    steps: ["Load customer record", "Apply brand tone", "Generate draft", "Queue for approval"],
  },
};

function respond(text: string): { reply: string; meta: string; flow?: keyof typeof WORKFLOWS } {
  const t = text.toLowerCase();
  if (/(lead|qualif|prospect|deal)/.test(t))
    return {
      reply:
        "Qualified as high intent. Company size 40–120, budget signal present, decision-maker confirmed. I've scored this 84/100 and routed it to the sales queue with a 3-touch nurture sequence scheduled.",
      meta: "confidence 0.94 · sales-qualifier",
      flow: "lead",
    };
  if (/(order|ship|deliver|refund|return)/.test(t))
    return {
      reply:
        "Order #48219 shipped Tuesday and is out for delivery today. A grounded reply with the live tracking link is drafted for the customer, and the refund window policy is attached for the agent review.",
      meta: "confidence 0.91 · support-agent · 2 sources",
      flow: "support",
    };
  if (/(email|draft|follow)/.test(t))
    return {
      reply:
        "Draft ready: subject “Quick recap + next step”, 3 short paragraphs in your brand voice, personalisation pulled from the last two calls. Queued for your approval — nothing sends without it.",
      meta: "confidence 0.88 · email-drafter",
      flow: "email",
    };
  if (/(price|pricing|plan|cost|pro plan)/.test(t))
    return {
      reply:
        "From the knowledge base: Pro includes 5 seats, unlimited workflows and priority support. I've cited pages 3 and 11 of the pricing document and attached a comparison link the customer can open.",
      meta: "confidence 0.96 · knowledge-index · cited",
      flow: "support",
    };
  return {
    reply:
      "I've summarised the thread, matched two knowledge-base articles and drafted a response for approval. If you'd prefer a human, I can hand over with full context in one click.",
    meta: "confidence 0.83 · support-agent",
    flow: "support",
  };
}

export default function NexoraDemo() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 1,
      from: "agent",
      text: "Nexora online. 4 agents connected, knowledge base synced 6 minutes ago. Ask me anything — I'll answer from your data and show the reasoning.",
      meta: "system · grounded on 214 documents",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [flow, setFlow] = useState<{ label: string; steps: string[] } | null>(null);
  const [done, setDone] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const idRef = useRef(2);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  useEffect(() => {
    if (!flow) return;
    setDone(0);
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setDone(i);
      if (i >= flow.steps.length) clearInterval(t);
    }, 520);
    return () => clearInterval(t);
  }, [flow]);

  function send(text: string) {
    const value = text.trim();
    if (!value || typing) return;
    const uid = idRef.current++;
    setMessages((m) => [...m, { id: uid, from: "user", text: value }]);
    setInput("");
    setTyping(true);
    setFlow(null);

    const result = respond(value);
    window.setTimeout(() => {
      setMessages((m) => [...m, { id: idRef.current++, from: "agent", text: result.reply, meta: result.meta }]);
      setTyping(false);
      if (result.flow) setFlow(WORKFLOWS[result.flow]);
    }, 1150);
  }

  return (
    <DemoWindow url="app.nexora.ai/console" accent="#8b7dff" badge="Live demo">
      <div className="relative grid min-h-[560px] grid-cols-1 bg-[#07070d] lg:grid-cols-[190px_1fr_240px]">
        <div className="absolute inset-0 opacity-60" aria-hidden>
          <ParticleField density={0.00016} />
        </div>

        {/* Agent rail */}
        <aside className="relative z-10 hidden border-r border-white/6 bg-black/35 p-3.5 lg:block">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#8b7dff]/18 text-[#8b7dff]">
              <IconNeural className="h-4 w-4" />
            </span>
            <div>
              <p className="font-display text-[0.8rem] font-bold text-warm">NEXORA</p>
              <p className="font-mono text-[8px] tracking-[0.2em] text-metal uppercase">Operating console</p>
            </div>
          </div>
          <p className="mt-5 font-mono text-[8px] tracking-[0.24em] text-steel uppercase">Agents</p>
          <ul className="mt-2.5 space-y-1.5">
            {AGENTS.map((a) => (
              <li key={a.name} className="rounded-lg border border-white/6 bg-white/[0.025] px-2.5 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[0.72rem] text-warm/85">{a.name}</span>
                  <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${a.state === "Standby" ? "bg-[#ffb877]" : "bg-[#35d6c4]"}`} />
                </div>
                <div className="mt-1.5 h-[3px] w-full overflow-hidden rounded-full bg-white/8">
                  <div className="h-full rounded-full bg-[#8b7dff]" style={{ width: `${a.load}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-lg border border-[#8b7dff]/25 bg-[#8b7dff]/8 p-2.5">
            <p className="font-mono text-[8px] tracking-[0.2em] text-[#b6adff] uppercase">Deflection</p>
            <p className="mt-1 font-display text-xl font-bold text-warm">68%</p>
            <p className="mt-0.5 text-[0.66rem] text-metal">resolved without a human</p>
          </div>
        </aside>

        {/* Conversation */}
        <div className="relative z-10 flex min-h-[520px] flex-col border-r border-white/6">
          <div className="flex items-center justify-between border-b border-white/6 px-4 py-3">
            <div>
              <p className="font-display text-[0.9rem] font-bold text-warm">Conversation #4821</p>
              <p className="font-mono text-[8px] tracking-[0.2em] text-metal uppercase">Inbound · web chat · priority high</p>
            </div>
            <Pill tone="good">agent online</Pill>
          </div>

          <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[0.82rem] leading-relaxed ${
                      m.from === "user"
                        ? "rounded-br-sm bg-[#8b7dff]/18 text-warm"
                        : "rounded-bl-sm border border-white/8 bg-white/[0.04] text-warm/88"
                    }`}
                  >
                    {m.text}
                    {m.meta && (
                      <p className="mt-1.5 font-mono text-[8px] tracking-[0.14em] text-metal uppercase">{m.meta}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {typing && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/8 bg-white/[0.04] px-3.5 py-3">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-[#8b7dff]"
                      animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.14 }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-white/6 px-4 py-3">
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => send(s)}
                  className="cursor-pointer rounded-full border border-white/10 px-2.5 py-1 text-[0.68rem] text-metal transition-colors hover:border-[#8b7dff]/60 hover:text-warm"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 focus-within:border-[#8b7dff]/60"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask the agent…"
                aria-label="Message the Nexora agent"
                className="min-w-0 flex-1 bg-transparent text-[0.82rem] text-warm placeholder:text-steel focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full bg-[#8b7dff] text-void transition-transform hover:scale-105"
              >
                <IconArrow className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Workflow + analytics */}
        <aside className="relative z-10 hidden flex-col gap-3 bg-black/30 p-3.5 lg:flex">
          <Panel title="Workflow inspector">
            {flow ? (
              <div>
                <p className="text-[0.76rem] font-semibold text-warm">{flow.label}</p>
                <ul className="mt-3 space-y-2">
                  {flow.steps.map((s, i) => {
                    const complete = i < done;
                    const current = i === done;
                    return (
                      <li key={s} className="flex items-center gap-2.5">
                        <span
                          className={`grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full border text-[8px] ${
                            complete
                              ? "border-[#35d6c4] bg-[#35d6c4]/18 text-[#35d6c4]"
                              : current
                                ? "border-[#8b7dff] text-[#8b7dff]"
                                : "border-white/12 text-steel"
                          }`}
                        >
                          {complete ? <IconCheck className="h-2.5 w-2.5" /> : i + 1}
                        </span>
                        <span className={`text-[0.74rem] ${complete ? "text-warm/80" : current ? "text-warm" : "text-steel"}`}>
                          {s}
                        </span>
                        {current && (
                          <motion.span
                            className="ml-auto h-1.5 w-1.5 rounded-full bg-[#8b7dff]"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          />
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : (
              <p className="text-[0.74rem] leading-relaxed text-metal">
                Send a message to trigger a chain. Each step runs with an audit entry and an approval gate where a human
                decides.
              </p>
            )}
          </Panel>

          <div className="grid grid-cols-2 gap-2.5">
            <StatTile label="First reply" value={11} suffix="s" accent="#35d6c4" />
            <StatTile label="CSAT" value={4.8} decimals={1} accent="#8b7dff" />
            <StatTile label="Leads / day" value={37} accent="#ff5a1f" />
            <StatTile label="Hours saved" value={26} suffix="h" accent="#35d6c4" />
          </div>

          <Panel title="Guardrails" className="mt-auto">
            <ul className="space-y-1.5 text-[0.7rem] text-metal">
              {["Citations required", "Human approval on send", "PII redaction on", "Escalation after 2 tries"].map((g) => (
                <li key={g} className="flex items-center gap-2">
                  <IconBolt className="h-3 w-3 text-[#35d6c4]" />
                  {g}
                </li>
              ))}
            </ul>
          </Panel>
        </aside>
      </div>
    </DemoWindow>
  );
}
