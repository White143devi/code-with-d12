"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { BarRows, ColumnChart, DemoWindow, Panel, Pill, Segmented } from "@/components/demos/kit";
import { currency } from "@/lib/utils";

const REVENUE = [
  { label: "Sep", value: 41200 },
  { label: "Oct", value: 46800 },
  { label: "Nov", value: 43100 },
  { label: "Dec", value: 58400 },
  { label: "Jan", value: 52900 },
  { label: "Feb", value: 67300 },
];

const SPEND = [
  { label: "Sep", value: 18400 },
  { label: "Oct", value: 19200 },
  { label: "Nov", value: 21600 },
  { label: "Dec", value: 24800 },
  { label: "Jan", value: 22100 },
  { label: "Feb", value: 26400 },
];

const CHANNELS = [
  { label: "Organic search", value: 38, display: "38% · 12.4k sessions" },
  { label: "Paid social", value: 24, display: "24% · 7.8k sessions" },
  { label: "Email / lifecycle", value: 18, display: "18% · 5.9k sessions" },
  { label: "Referral & partners", value: 12, display: "12% · 3.9k sessions" },
  { label: "Direct", value: 8, display: "8% · 2.6k sessions" },
];

const FUNNEL = [
  { stage: "Sessions", value: 32600, rate: "100%" },
  { stage: "Engaged", value: 14280, rate: "43.8%" },
  { stage: "Leads", value: 3140, rate: "22.0%" },
  { stage: "Qualified", value: 986, rate: "31.4%" },
  { stage: "Opportunities", value: 312, rate: "31.6%" },
  { stage: "Closed won", value: 74, rate: "23.7%" },
];

const CAMPAIGNS = [
  { name: "Always-on search · EU", channel: "Paid search", spend: 8420, leads: 412, conv: 4.9, roas: 5.2, status: "Live" },
  { name: "Founder stories · social", channel: "Paid social", spend: 5160, leads: 288, conv: 5.6, roas: 4.1, status: "Live" },
  { name: "Lifecycle re-engagement", channel: "Email", spend: 1240, leads: 194, conv: 8.2, roas: 11.4, status: "Live" },
  { name: "Partner co-marketing Q1", channel: "Referral", spend: 3600, leads: 96, conv: 3.1, roas: 6.8, status: "Paused" },
  { name: "Retargeting · cart abandon", channel: "Display", spend: 2180, leads: 61, conv: 2.2, roas: 1.9, status: "Needs review" },
];

const CONTENT = [
  { week: "W1", items: ["Teardown article", "3 short-form", "Newsletter"] },
  { week: "W2", items: ["Case walkthrough", "2 short-form", "Webinar"] },
  { week: "W3", items: ["Comparison page", "4 short-form", "Newsletter"] },
  { week: "W4", items: ["Founder interview", "2 short-form", "Email sequence"] },
];

export default function GrowthPilotDemo() {
  const [tab, setTab] = useState<"performance" | "funnel" | "content">("performance");
  const [series, setSeries] = useState<"revenue" | "spend">("revenue");

  const totalSpend = CAMPAIGNS.reduce((a, c) => a + c.spend, 0);
  const totalLeads = CAMPAIGNS.reduce((a, c) => a + c.leads, 0);

  return (
    <DemoWindow url="growthpilot.io/console" accent="#ff5a1f" badge="Simulated data">
      <div className="min-h-[560px] bg-[#101014]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/6 px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-flame/15 font-display text-[0.8rem] font-bold text-flame">G</span>
            <div>
              <p className="font-display text-[0.9rem] font-bold text-warm">GrowthPilot</p>
              <p className="font-mono text-[8px] tracking-[0.2em] text-metal uppercase">Marketing intelligence</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Segmented
              options={[
                { key: "performance" as const, label: "Performance" },
                { key: "funnel" as const, label: "Funnel" },
                { key: "content" as const, label: "Content" },
              ]}
              value={tab}
              onChange={setTab}
            />
          </div>
        </div>

        <div className="grid gap-3 p-4">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              { label: "Marketing spend", value: currency(totalSpend), delta: "▲ 9.4% MoM", tone: "warn" as const },
              { label: "Qualified leads", value: totalLeads.toLocaleString(), delta: "▲ 21.8% MoM", tone: "good" as const },
              { label: "Blended CAC", value: currency(Math.round(totalSpend / 74)), delta: "▼ 6.1% improved", tone: "good" as const },
              { label: "Blended ROAS", value: "5.4×", delta: "▲ 0.6× vs Jan", tone: "good" as const },
            ].map((k) => (
              <div key={k.label} className="rounded-xl border border-white/8 bg-white/[0.025] p-3.5">
                <p className="font-mono text-[8.5px] tracking-[0.22em] text-metal uppercase">{k.label}</p>
                <p className="mt-2 font-display text-[1.3rem] font-bold text-warm">{k.value}</p>
                <Pill tone={k.tone} className="mt-2">
                  {k.delta}
                </Pill>
              </div>
            ))}
          </div>

          {tab === "performance" && (
            <>
              <Panel
                title="Monthly trend"
                action={
                  <Segmented
                    options={[
                      { key: "revenue" as const, label: "Revenue" },
                      { key: "spend" as const, label: "Spend" },
                    ]}
                    value={series}
                    onChange={setSeries}
                    accent={series === "revenue" ? "#ff5a1f" : "#9aa0ac"}
                  />
                }
              >
                <motion.div key={series} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
                  <ColumnChart data={series === "revenue" ? REVENUE : SPEND} accent={series === "revenue" ? "#ff5a1f" : "#9aa0ac"} height={150} />
                </motion.div>
              </Panel>

              <div className="grid gap-3 lg:grid-cols-2">
                <Panel title="Channel contribution">
                  <BarRows rows={CHANNELS} accent="#ffb877" />
                </Panel>
                <Panel title="Campaign performance" action={<Pill>{CAMPAIGNS.length} active</Pill>}>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[420px] text-left">
                      <thead>
                        <tr className="border-b border-white/8">
                          {["Campaign", "Leads", "Conv.", "ROAS", "State"].map((h) => (
                            <th key={h} className="px-1.5 py-2 font-mono text-[8px] tracking-[0.18em] text-steel uppercase">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {CAMPAIGNS.map((c, i) => (
                          <motion.tr
                            key={c.name}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                          >
                            <td className="px-1.5 py-2.5">
                              <p className="text-[0.78rem] text-warm/90">{c.name}</p>
                              <p className="font-mono text-[8px] tracking-[0.14em] text-steel uppercase">{c.channel}</p>
                            </td>
                            <td className="px-1.5 py-2.5 font-mono text-[0.78rem] text-warm/85">{c.leads}</td>
                            <td className="px-1.5 py-2.5 font-mono text-[0.78rem] text-warm/85">{c.conv}%</td>
                            <td className="px-1.5 py-2.5 font-mono text-[0.78rem]" style={{ color: c.roas >= 4 ? "#35d6c4" : "#ffb877" }}>
                              {c.roas}×
                            </td>
                            <td className="px-1.5 py-2.5">
                              <Pill tone={c.status === "Live" ? "good" : c.status === "Paused" ? "warn" : "bad"}>{c.status}</Pill>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Panel>
              </div>
            </>
          )}

          {tab === "funnel" && (
            <Panel title="Lead funnel · last 30 days" action={<Pill tone="warn">Biggest drop: engaged → lead</Pill>}>
              <div className="space-y-2.5">
                {FUNNEL.map((f, i) => {
                  const width = (f.value / FUNNEL[0].value) * 100;
                  return (
                    <div key={f.stage}>
                      <div className="flex items-baseline justify-between font-mono text-[9px] tracking-[0.14em] uppercase">
                        <span className="text-metal">{f.stage}</span>
                        <span className="text-warm/85">
                          {f.value.toLocaleString()} · {f.rate}
                        </span>
                      </div>
                      <div className="mt-1.5 h-7 w-full overflow-hidden rounded-md bg-white/5">
                        <motion.div
                          className="flex h-full items-center rounded-md px-2"
                          style={{
                            background: `linear-gradient(90deg, rgba(255,90,31,${0.9 - i * 0.12}), rgba(255,184,119,${0.5 - i * 0.06}))`,
                          }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${Math.max(width, 8)}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <span className="font-mono text-[8px] tracking-[0.16em] text-void/80 uppercase">
                            {width.toFixed(1)}%
                          </span>
                        </motion.div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 rounded-xl border border-white/8 bg-white/[0.025] p-3.5">
                <p className="font-mono text-[8.5px] tracking-[0.22em] text-flame uppercase">Recommended action</p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-warm/80">
                  Engaged → Lead converts at 22%. Adding a comparison page and an exit-intent offer at this stage is the
                  highest-leverage change available in the current funnel.
                </p>
              </div>
            </Panel>
          )}

          {tab === "content" && (
            <Panel title="Content plan · next 4 weeks" action={<Pill tone="good">12 assets scheduled</Pill>}>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {CONTENT.map((w, wi) => (
                  <motion.div
                    key={w.week}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: wi * 0.08, duration: 0.5 }}
                    className="rounded-xl border border-white/8 bg-white/[0.025] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[9px] tracking-[0.22em] text-flame uppercase">{w.week}</p>
                      <span className="h-1.5 w-1.5 rounded-full bg-flame" />
                    </div>
                    <ul className="mt-3 space-y-2">
                      {w.items.map((it) => (
                        <li key={it} className="flex items-start gap-2 text-[0.78rem] text-warm/80">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-metal" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { k: "Publishing cadence", v: "3 assets / week" },
                  { k: "Best format", v: "Teardown long-read" },
                  { k: "Expected lift", v: "+18% engaged sessions" },
                ].map((x) => (
                  <div key={x.k} className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                    <p className="font-mono text-[8px] tracking-[0.2em] text-steel uppercase">{x.k}</p>
                    <p className="mt-1.5 text-[0.9rem] font-semibold text-warm">{x.v}</p>
                  </div>
                ))}
              </div>
            </Panel>
          )}
        </div>
      </div>
    </DemoWindow>
  );
}
