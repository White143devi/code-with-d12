"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { IconChevron, IconWhatsapp } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";

export type EnquiryRow = {
  id: number;
  name: string;
  email: string;
  company: string | null;
  phone: string | null;
  whatsapp: boolean;
  service: string;
  projectType: string | null;
  budget: string;
  timeline: string | null;
  message: string;
  source: string | null;
  status: string;
  score: number | null;
  createdAt: string;
};

const STATUSES = ["new", "contacted", "qualified", "proposal", "won", "lost", "archive"];

const TONES: Record<string, string> = {
  new: "#ff5a1f",
  contacted: "#ffb877",
  qualified: "#8b7dff",
  proposal: "#3aa8ff",
  won: "#35d6c4",
  lost: "#ff6b5a",
  archive: "#87879a",
};

export default function EnquiryTable({ rows }: { rows: EnquiryRow[] }) {
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState<number | null>(rows[0]?.id ?? null);
  const [busy, setBusy] = useState<number | null>(null);
  const [local, setLocal] = useState<Record<number, string>>({});

  const data = useMemo(() => rows.map((r) => ({ ...r, status: local[r.id] ?? r.status })), [rows, local]);
  const shown = filter === "all" ? data : data.filter((r) => r.status === filter);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: data.length };
    for (const r of data) c[r.status] = (c[r.status] ?? 0) + 1;
    return c;
  }, [data]);

  async function setStatus(id: number, status: string) {
    setBusy(id);
    setLocal((l) => ({ ...l, [id]: status }));
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("failed");
    } catch {
      setLocal((l) => {
        const copy = { ...l };
        delete copy[id];
        return copy;
      });
    } finally {
      setBusy(null);
    }
  }

  if (rows.length === 0) {
    return (
      <div className="rounded-[22px] border border-white/8 bg-graphite p-10 text-center">
        <p className="font-display text-[1.3rem] font-bold text-warm">No enquiries yet</p>
        <p className="mx-auto mt-3 max-w-md text-[0.88rem] leading-relaxed text-metal">
          Submissions from the contact form on the public site land here instantly, with a qualification score and a
          WhatsApp deep link for each one.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["all", ...STATUSES].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={`relative cursor-pointer rounded-full border px-3.5 py-2 font-mono text-[9px] tracking-[0.18em] uppercase transition-colors ${
              filter === s ? "border-flame text-void" : "border-white/12 text-metal hover:border-white/30 hover:text-warm"
            }`}
          >
            {filter === s && <motion.span layoutId="admin-filter" className="absolute inset-0 rounded-full bg-flame" />}
            <span className="relative z-10">
              {s} <span className="opacity-60">{counts[s] ?? 0}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-2.5">
        <AnimatePresence initial={false}>
          {shown.map((r) => {
            const open = openId === r.id;
            const tone = TONES[r.status] ?? "#87879a";
            return (
              <motion.div
                key={r.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="overflow-hidden rounded-[20px] border border-white/8 bg-graphite"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : r.id)}
                  className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03]"
                >
                  <span className="h-8 w-[3px] shrink-0 rounded-full" style={{ background: tone }} />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-[1rem] font-bold text-warm">{r.name}</span>
                      <span className="truncate text-[0.8rem] text-metal">{r.email}</span>
                    </span>
                    <span className="mt-1 block truncate font-mono text-[9px] tracking-[0.16em] text-steel uppercase">
                      {r.service} · {r.budget} · {new Date(r.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
                    </span>
                  </span>
                  {r.score != null && (
                    <span className="hidden shrink-0 text-right sm:block">
                      <span className="block font-display text-[1.05rem] font-bold" style={{ color: tone }}>
                        {Math.round(r.score)}
                      </span>
                      <span className="block font-mono text-[8px] tracking-[0.18em] text-steel uppercase">score</span>
                    </span>
                  )}
                  <IconChevron className={`h-4 w-4 shrink-0 text-metal transition-transform ${open ? "rotate-90" : ""}`} />
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-5 border-t border-white/8 px-5 py-5 lg:grid-cols-[1.3fr_0.7fr]">
                        <div>
                          <p className="font-mono text-[9px] tracking-[0.24em] text-steel uppercase">Requirements</p>
                          <p className="mt-2.5 text-[0.9rem] leading-relaxed text-warm/85">{r.message}</p>
                          <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/8 bg-white/6 sm:grid-cols-3">
                            {[
                              { k: "Company", v: r.company || "—" },
                              { k: "Phone", v: r.phone || "—" },
                              { k: "Project type", v: r.projectType || "—" },
                              { k: "Timeline", v: r.timeline || "—" },
                              { k: "Source", v: r.source || "—" },
                              { k: "WhatsApp opt-in", v: r.whatsapp ? "Yes" : "No" },
                            ].map((row) => (
                              <div key={row.k} className="bg-graphite px-3 py-2.5">
                                <dt className="font-mono text-[8px] tracking-[0.18em] text-steel uppercase">{row.k}</dt>
                                <dd className="mt-1 truncate text-[0.8rem] text-warm/85">{row.v}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <p className="font-mono text-[9px] tracking-[0.24em] text-steel uppercase">Pipeline status</p>
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {STATUSES.map((s) => (
                                <button
                                  key={s}
                                  type="button"
                                  disabled={busy === r.id}
                                  onClick={() => setStatus(r.id, s)}
                                  className={`cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[8.5px] tracking-[0.14em] uppercase transition-all disabled:opacity-50 ${
                                    r.status === s ? "text-void" : "border-white/12 text-metal hover:text-warm"
                                  }`}
                                  style={r.status === s ? { background: TONES[s], borderColor: TONES[s] } : undefined}
                                >
                                  {s}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="grid gap-2">
                            <a
                              href={`mailto:${r.email}?subject=${encodeURIComponent("Your project with CODE | WITH - D")}`}
                              className="rounded-full border border-white/12 px-4 py-2.5 text-center text-[0.72rem] font-bold tracking-[0.14em] text-warm uppercase transition-colors hover:border-flame hover:text-flame"
                            >
                              Reply by email
                            </a>
                            <a
                              href={whatsappLink(
                                `Hi ${r.name}, this is CODE | WITH - D following up on your ${r.service} enquiry (ref CWD-${r.id}).`,
                              )}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center justify-center gap-2 rounded-full bg-flame px-4 py-2.5 text-[0.72rem] font-bold tracking-[0.14em] text-void uppercase"
                            >
                              <IconWhatsapp className="h-4 w-4" /> WhatsApp {r.name.split(" ")[0]}
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {shown.length === 0 && (
          <p className="rounded-[20px] border border-white/8 bg-graphite px-5 py-10 text-center text-[0.88rem] text-metal">
            Nothing in the “{filter}” column.
          </p>
        )}
      </div>
    </div>
  );
}
