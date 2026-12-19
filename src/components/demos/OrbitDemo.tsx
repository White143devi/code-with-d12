"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { AreaChart, BarRows, ColumnChart, DemoWindow, Donut, Panel, Pill, Segmented, StatTile } from "@/components/demos/kit";
import { IconSearch } from "@/components/ui/Icons";
import { currency } from "@/lib/utils";

const RANGES = [
  { key: "3m", label: "3M", points: [412, 438, 421, 467, 498, 481, 524, 561, 548, 592, 618, 641] },
  { key: "6m", label: "6M", points: [388, 402, 431, 419, 462, 488, 471, 512, 549, 531, 578, 604, 592, 631, 658, 644, 689, 712, 701, 742, 768, 754, 791, 818] },
  { key: "12m", label: "12M", points: [298, 321, 344, 331, 368, 391, 377, 412, 438, 421, 467, 498, 481, 524, 561, 548, 592, 618, 641, 629, 668, 702, 688, 731, 758, 744, 789, 812, 801, 844, 871, 858, 902, 931, 918, 964] },
] as const;

type RangeKey = (typeof RANGES)[number]["key"];

const EXPENSES = [
  { label: "Payroll", value: 184000, color: "#35d6c4" },
  { label: "Infrastructure", value: 46200, color: "#5aa9e6" },
  { label: "Marketing", value: 38400, color: "#d98a6a" },
  { label: "Operations", value: 24800, color: "#8b7dff" },
  { label: "Software", value: 15600, color: "#ffb877" },
];

const BUDGETS = [
  { label: "Engineering", value: 168, display: "168k / 180k" },
  { label: "Go-to-market", value: 92, display: "46k / 50k" },
  { label: "Infrastructure", value: 74, display: "37k / 50k" },
  { label: "People ops", value: 58, display: "29k / 40k" },
  { label: "R&D", value: 31, display: "31k / 35k" },
];

const TRANSACTIONS = [
  { id: "TX-90412", date: "12 Feb", payee: "Northwind Cloud", category: "Infrastructure", amount: -4218.4, status: "Reconciled" },
  { id: "TX-90411", date: "11 Feb", payee: "Acme Logistics Ltd", category: "Revenue", amount: 28400, status: "Cleared" },
  { id: "TX-90408", date: "10 Feb", payee: "Figma Annual", category: "Software", amount: -1860, status: "Reconciled" },
  { id: "TX-90405", date: "09 Feb", payee: "Payroll run — Feb", category: "Payroll", amount: -96240, status: "Cleared" },
  { id: "TX-90402", date: "08 Feb", payee: "Kestrel Retail Group", category: "Revenue", amount: 14750, status: "Pending" },
  { id: "TX-90399", date: "07 Feb", payee: "Paid search — EMEA", category: "Marketing", amount: -7420, status: "Reconciled" },
  { id: "TX-90394", date: "06 Feb", payee: "Halden Manufacturing", category: "Revenue", amount: 41200, status: "Cleared" },
  { id: "TX-90390", date: "05 Feb", payee: "Office lease", category: "Operations", amount: -6300, status: "Flagged" },
];

const MONTHS = [
  { label: "Sep", value: 412 },
  { label: "Oct", value: 468 },
  { label: "Nov", value: 431 },
  { label: "Dec", value: 522 },
  { label: "Jan", value: 498 },
  { label: "Feb", value: 596 },
];

export default function OrbitDemo() {
  const [tab, setTab] = useState<"overview" | "transactions" | "budgets">("overview");
  const [range, setRange] = useState<RangeKey>("6m");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const points = RANGES.find((r) => r.key === range)?.points ?? RANGES[1].points;
  const totalExpense = EXPENSES.reduce((a, s) => a + s.value, 0);

  const rows = useMemo(() => {
    return TRANSACTIONS.filter((t) => {
      const matchQ =
        !query ||
        t.payee.toLowerCase().includes(query.toLowerCase()) ||
        t.id.toLowerCase().includes(query.toLowerCase());
      const matchC = category === "All" || t.category === category;
      return matchQ && matchC;
    });
  }, [query, category]);

  return (
    <DemoWindow url="orbit.finance/dashboard" accent="#35d6c4" badge="Simulated ledger">
      <div className="min-h-[560px] bg-[#080b0c]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/6 px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#35d6c4]/15 font-display text-[0.8rem] font-bold text-[#35d6c4]">
              O
            </span>
            <div>
              <p className="font-display text-[0.9rem] font-bold text-warm">Orbit Finance</p>
              <p className="font-mono text-[8px] tracking-[0.2em] text-metal uppercase">Halden Group · consolidated</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Segmented
              options={[
                { key: "overview" as const, label: "Overview" },
                { key: "transactions" as const, label: "Ledger" },
                { key: "budgets" as const, label: "Budgets" },
              ]}
              value={tab}
              onChange={setTab}
              accent="#35d6c4"
            />
            <Segmented
              options={RANGES.map((r) => ({ key: r.key, label: r.label }))}
              value={range}
              onChange={(v) => setRange(v as RangeKey)}
              accent="#d98a6a"
            />
          </div>
        </div>

        <div className="grid gap-3 p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatTile label="Cash position" value={2841620} prefix="$" accent="#35d6c4" delta="▲ 12.4% vs last period" />
            <StatTile label="Runway" value={18} suffix=" mo" accent="#35d6c4" delta="▲ 2 months" />
            <StatTile label="Net inflow" value={486210} prefix="$" accent="#35d6c4" delta="▲ 8.1%" />
            <StatTile label="Burn rate" value={158400} prefix="$" accent="#d98a6a" delta="▼ 3.2% optimised" />
          </div>

          {tab === "overview" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
              <Panel title={`Cash flow · ${range.toUpperCase()}`} action={<Pill tone="good">reconciled</Pill>} className="min-h-[240px]">
                <div className="h-[190px]">
                  <AreaChart points={points as unknown as number[]} accent="#35d6c4" height={190} />
                </div>
              </Panel>
              <Panel title="Expense structure" action={<Pill>{currency(totalExpense)}</Pill>}>
                <div className="flex items-center gap-4">
                  <Donut
                    segments={EXPENSES}
                    centerLabel="total spend"
                    centerValue={`${Math.round(totalExpense / 1000)}k`}
                  />
                  <ul className="min-w-0 flex-1 space-y-2">
                    {EXPENSES.map((e) => (
                      <li key={e.label} className="flex items-center justify-between gap-2 text-[0.76rem]">
                        <span className="flex min-w-0 items-center gap-2 text-metal">
                          <i className="h-2 w-2 shrink-0 rounded-full" style={{ background: e.color }} />
                          <span className="truncate">{e.label}</span>
                        </span>
                        <span className="shrink-0 font-mono text-warm/85">{Math.round((e.value / totalExpense) * 100)}%</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Panel>
              <Panel title="Revenue by month" className="lg:col-span-2">
                <ColumnChart data={MONTHS} accent="#35d6c4" height={130} />
              </Panel>
            </motion.div>
          )}

          {tab === "transactions" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Panel title="Transaction ledger" action={<Pill>{rows.length} of {TRANSACTIONS.length}</Pill>}>
                <div className="mb-3 flex flex-wrap gap-2">
                  <label className="flex min-w-[180px] flex-1 items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-2">
                    <IconSearch className="h-3.5 w-3.5 text-steel" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search payee or reference"
                      aria-label="Search transactions"
                      className="min-w-0 flex-1 bg-transparent text-[0.78rem] text-warm placeholder:text-steel focus:outline-none"
                    />
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {["All", "Revenue", "Payroll", "Marketing", "Infrastructure"].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCategory(c)}
                        className={`cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[8.5px] tracking-[0.14em] uppercase transition-colors ${
                          category === c ? "border-[#35d6c4] bg-[#35d6c4]/12 text-[#35d6c4]" : "border-white/10 text-metal hover:text-warm"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-white/8">
                        {["Reference", "Date", "Payee", "Category", "Status", "Amount"].map((h) => (
                          <th key={h} className="px-2 py-2 font-mono text-[8px] tracking-[0.2em] text-steel uppercase">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((t, i) => (
                        <motion.tr
                          key={t.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.04 }}
                          className="group border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                        >
                          <td className="px-2 py-2.5 font-mono text-[0.72rem] text-metal">{t.id}</td>
                          <td className="px-2 py-2.5 font-mono text-[0.72rem] text-metal">{t.date}</td>
                          <td className="px-2 py-2.5 text-[0.8rem] text-warm/90">{t.payee}</td>
                          <td className="px-2 py-2.5 text-[0.76rem] text-metal">{t.category}</td>
                          <td className="px-2 py-2.5">
                            <Pill tone={t.status === "Flagged" ? "bad" : t.status === "Pending" ? "warn" : "good"}>{t.status}</Pill>
                          </td>
                          <td className={`px-2 py-2.5 text-right font-mono text-[0.8rem] ${t.amount > 0 ? "text-[#35d6c4]" : "text-warm/80"}`}>
                            {t.amount > 0 ? "+" : "−"}
                            {currency(Math.abs(t.amount))}
                          </td>
                        </motion.tr>
                      ))}
                      {rows.length === 0 && (
                        <tr>
                          <td colSpan={6} className="px-2 py-8 text-center text-[0.8rem] text-metal">
                            No transactions match that filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </Panel>
            </motion.div>
          )}

          {tab === "budgets" && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="grid gap-3 lg:grid-cols-2">
              <Panel title="Plan vs actual" action={<Pill tone="warn">2 near threshold</Pill>}>
                <BarRows rows={BUDGETS} accent="#35d6c4" />
              </Panel>
              <Panel title="Variance signals">
                <ul className="space-y-2.5">
                  {[
                    { t: "Go-to-market at 92% of plan", s: "Paid search pacing 11% ahead — reallocate or cap.", tone: "warn" as const },
                    { t: "Infrastructure down 26%", s: "Reserved-instance migration landed early.", tone: "good" as const },
                    { t: "R&D tracking to plan", s: "Two contractor invoices expected next cycle.", tone: "good" as const },
                    { t: "Operations flagged", s: "Duplicate office lease entry needs review.", tone: "bad" as const },
                  ].map((row) => (
                    <li key={row.t} className="rounded-lg border border-white/8 bg-white/[0.025] p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[0.8rem] font-semibold text-warm">{row.t}</p>
                        <Pill tone={row.tone}>{row.tone}</Pill>
                      </div>
                      <p className="mt-1 text-[0.76rem] text-metal">{row.s}</p>
                    </li>
                  ))}
                </ul>
              </Panel>
            </motion.div>
          )}
        </div>
      </div>
    </DemoWindow>
  );
}
