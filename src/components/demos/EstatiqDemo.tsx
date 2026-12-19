"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { DemoWindow, Pill } from "@/components/demos/kit";
import { IconArrow, IconCheck, IconClose, IconSearch } from "@/components/ui/Icons";
import { currency } from "@/lib/utils";

type Listing = {
  id: string;
  title: string;
  location: string;
  price: number;
  beds: number;
  baths: number;
  area: number;
  type: "Villa" | "Penthouse" | "Estate";
  view: "Ocean" | "City" | "Valley";
  tag: string;
  amenities: string[];
  blurb: string;
  x: number;
  y: number;
  photo: boolean;
  tint: string;
};

const LISTINGS: Listing[] = [
  {
    id: "est-01",
    title: "Casa Meridian",
    location: "Amalfi Coast, IT",
    price: 4850000,
    beds: 5,
    baths: 6,
    area: 620,
    type: "Villa",
    view: "Ocean",
    tag: "New this week",
    amenities: ["Infinity pool", "Cliff terrace", "Wine cellar", "Guest house", "Smart climate"],
    blurb:
      "A layered concrete villa cut into the cliff, with a 22-metre infinity edge that disappears into the water below.",
    x: 52,
    y: 34,
    photo: true,
    tint: "#e7c9a3",
  },
  {
    id: "est-02",
    title: "The Ardent Penthouse",
    location: "Dubai Marina, AE",
    price: 7200000,
    beds: 4,
    baths: 5,
    area: 480,
    type: "Penthouse",
    view: "City",
    tag: "Private listing",
    amenities: ["Sky lounge", "Private lift", "Staff quarters", "Marina berth"],
    blurb: "Full-floor penthouse with a wraparound terrace, private lift lobby and a 60-metre marina berth included.",
    x: 71,
    y: 52,
    photo: false,
    tint: "#ffb877",
  },
  {
    id: "est-03",
    title: "Halden Ridge Estate",
    location: "Aspen, US",
    price: 9400000,
    beds: 7,
    baths: 9,
    area: 1120,
    type: "Estate",
    view: "Valley",
    tag: "Reduced",
    amenities: ["Ski-in access", "Spa wing", "Cinema", "Heated drive", "Timber hall"],
    blurb: "A timber-and-stone estate on 14 acres with direct ski access and a separate spa and cinema wing.",
    x: 22,
    y: 40,
    photo: false,
    tint: "#d9c3a8",
  },
  {
    id: "est-04",
    title: "Villa Solene",
    location: "Mykonos, GR",
    price: 3600000,
    beds: 4,
    baths: 4,
    area: 390,
    type: "Villa",
    view: "Ocean",
    tag: "Rental yield 6.2%",
    amenities: ["Sunset deck", "Plunge pool", "Outdoor kitchen", "Staff annexe"],
    blurb: "Cycladic minimalism with a shaded courtyard, plunge pool and a sunset deck built for long evenings.",
    x: 58,
    y: 44,
    photo: false,
    tint: "#f0e3d2",
  },
  {
    id: "est-05",
    title: "Kestrel Tower 61",
    location: "Singapore",
    price: 5980000,
    beds: 3,
    baths: 4,
    area: 310,
    type: "Penthouse",
    view: "City",
    tag: "Off-plan",
    amenities: ["Sky garden", "Concierge", "Gym floor", "Two parking bays"],
    blurb: "A glass-corner residence on the 61st floor with a shared sky garden and 24-hour concierge.",
    x: 82,
    y: 63,
    photo: false,
    tint: "#c9d3d8",
  },
];

const TYPES = ["All", "Villa", "Penthouse", "Estate"] as const;
const VIEWS = ["Any", "Ocean", "City", "Valley"] as const;
const BANDS = [
  { key: "any", label: "Any price", min: 0, max: Infinity },
  { key: "to4", label: "Up to $4M", min: 0, max: 4_000_000 },
  { key: "4to7", label: "$4M – $7M", min: 4_000_000, max: 7_000_000 },
  { key: "7up", label: "$7M+", min: 7_000_000, max: Infinity },
] as const;

function ArchitecturalArt({ tint, seed }: { tint: string; seed: number }) {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`sky-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141319" />
          <stop offset="60%" stopColor={tint} stopOpacity="0.35" />
          <stop offset="100%" stopColor="#0a0a0e" />
        </linearGradient>
        <linearGradient id={`glass-${seed}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tint} stopOpacity="0.85" />
          <stop offset="100%" stopColor={tint} stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#sky-${seed})`} />
      <circle cx={300 - seed * 12} cy="60" r="34" fill={tint} opacity="0.28" />
      <g opacity="0.9">
        <rect x="40" y="120" width="150" height="90" fill="#0e0e13" />
        <rect x="52" y="132" width="52" height="30" fill={`url(#glass-${seed})`} />
        <rect x="116" y="132" width="60" height="30" fill={tint} opacity="0.45" />
        <rect x="52" y="172" width="124" height="26" fill={tint} opacity="0.28" />
        <rect x="200" y="96" width="112" height="114" fill="#111118" />
        <rect x="212" y="108" width="88" height="42" fill={`url(#glass-${seed})`} />
        <rect x="212" y="160" width="40" height="40" fill={tint} opacity="0.5" />
        <rect x="262" y="160" width="38" height="40" fill={tint} opacity="0.24" />
        <rect x="322" y="140" width="52" height="70" fill="#0d0d12" />
        <rect x="330" y="150" width="36" height="20" fill={tint} opacity="0.4" />
      </g>
      <rect x="0" y="210" width="400" height="50" fill="#07070b" />
      <rect x="30" y="210" width="340" height="10" fill={tint} opacity="0.18" />
      <g opacity="0.5" stroke={tint} strokeWidth="0.8">
        <path d="M0 232h400M0 244h400" />
      </g>
    </svg>
  );
}

export default function EstatiqDemo() {
  const [type, setType] = useState<(typeof TYPES)[number]>("All");
  const [view, setView] = useState<(typeof VIEWS)[number]>("Any");
  const [band, setBand] = useState<(typeof BANDS)[number]["key"]>("any");
  const [beds, setBeds] = useState(0);
  const [selected, setSelected] = useState<Listing | null>(null);
  const [enquirySent, setEnquirySent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const results = useMemo(() => {
    const b = BANDS.find((x) => x.key === band) ?? BANDS[0];
    return LISTINGS.filter(
      (l) =>
        (type === "All" || l.type === type) &&
        (view === "Any" || l.view === view) &&
        l.price >= b.min &&
        l.price <= b.max &&
        l.beds >= beds,
    );
  }, [type, view, band, beds]);

  return (
    <DemoWindow url="estatiq.com/discover" accent="#e7c9a3" badge="Interactive search">
      <div className="relative min-h-[560px] bg-[#0c0b0a]">
        {/* Filter rail */}
        <div className="border-b border-white/6 px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex min-w-[190px] flex-1 items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2.5">
              <IconSearch className="h-3.5 w-3.5 text-steel" />
              <input
                placeholder="Search by location or residence"
                aria-label="Search listings"
                className="min-w-0 flex-1 bg-transparent text-[0.8rem] text-warm placeholder:text-steel focus:outline-none"
              />
            </label>
            <div className="flex flex-wrap gap-1.5">
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  className={`cursor-pointer rounded-full border px-3.5 py-2 font-mono text-[8.5px] tracking-[0.18em] uppercase transition-colors ${
                    type === t ? "border-[#e7c9a3] bg-[#e7c9a3]/12 text-[#e7c9a3]" : "border-white/10 text-metal hover:text-warm"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {VIEWS.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setView(v)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 font-mono text-[8.5px] tracking-[0.16em] uppercase transition-colors ${
                    view === v ? "bg-white/10 text-warm" : "text-steel hover:text-warm"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {BANDS.map((b) => (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => setBand(b.key)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 font-mono text-[8.5px] tracking-[0.16em] uppercase transition-colors ${
                    band === b.key ? "bg-white/10 text-warm" : "text-steel hover:text-warm"
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[8.5px] tracking-[0.16em] text-steel uppercase">Beds</span>
              {[0, 3, 4, 5].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBeds(b)}
                  className={`grid h-7 w-7 cursor-pointer place-items-center rounded-full border font-mono text-[9px] transition-colors ${
                    beds === b ? "border-[#e7c9a3] bg-[#e7c9a3]/12 text-[#e7c9a3]" : "border-white/10 text-steel hover:text-warm"
                  }`}
                >
                  {b === 0 ? "Any" : `${b}+`}
                </button>
              ))}
            </div>
            <span className="ml-auto font-mono text-[8.5px] tracking-[0.18em] text-metal uppercase">
              {results.length} residence{results.length === 1 ? "" : "s"}
            </span>
          </div>
        </div>

        <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Listings */}
          <motion.div layout className="grid gap-4 sm:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {results.map((l, i) => (
                <motion.button
                  key={l.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setFocused(l.id)}
                  onMouseLeave={() => setFocused(null)}
                  onClick={() => {
                    setSelected(l);
                    setEnquirySent(false);
                  }}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-white/8 bg-[#100f0e] text-left transition-colors hover:border-[#e7c9a3]/45"
                >
                  <div className="relative h-40 overflow-hidden">
                    {l.photo ? (
                      <Image
                        src="/images/projects/estatiq.svg"
                        alt={l.title}
                        fill
                        sizes="320px"
                        className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                      />
                    ) : (
                      <div className="h-full w-full transition-transform duration-[1400ms] group-hover:scale-110">
                        <ArchitecturalArt tint={l.tint} seed={i + 1} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0a] via-transparent to-transparent" />
                    <span className="absolute top-3 left-3">
                      <Pill className="bg-black/60 backdrop-blur">{l.tag}</Pill>
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h4 className="truncate font-display text-[1.05rem] font-bold tracking-tight text-warm">{l.title}</h4>
                        <p className="mt-1 font-mono text-[8.5px] tracking-[0.2em] text-steel uppercase">{l.location}</p>
                      </div>
                      <span className="shrink-0 font-display text-[0.95rem] font-bold text-[#e7c9a3]">
                        {currency(l.price)}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-3 border-t border-white/6 pt-3 font-mono text-[9px] tracking-[0.14em] text-metal uppercase">
                      <span>{l.beds} bed</span>
                      <span className="h-1 w-1 rounded-full bg-steel" />
                      <span>{l.baths} bath</span>
                      <span className="h-1 w-1 rounded-full bg-steel" />
                      <span>{l.area} m²</span>
                      <span className="ml-auto inline-flex items-center gap-1 text-[#e7c9a3] opacity-0 transition-opacity group-hover:opacity-100">
                        View <IconArrow className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
            {results.length === 0 && (
              <p className="col-span-full py-14 text-center text-[0.85rem] text-metal">
                No residences match those filters — widen the price band or view.
              </p>
            )}
          </motion.div>

          {/* Location plot */}
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-[#0e0d0c] p-4">
              <p className="font-mono text-[8.5px] tracking-[0.24em] text-steel uppercase">Portfolio map</p>
              <svg viewBox="0 0 100 80" className="mt-3 h-40 w-full" aria-hidden>
                <defs>
                  <pattern id="est-grid" width="6" height="6" patternUnits="userSpaceOnUse">
                    <path d="M6 0H0v6" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.4" />
                  </pattern>
                </defs>
                <rect width="100" height="80" fill="url(#est-grid)" />
                <path d="M8 58 C22 44, 34 62, 48 52 S74 34, 92 46" fill="none" stroke="rgba(231,201,163,0.25)" strokeWidth="0.8" />
                <path d="M4 26 C20 18, 38 30, 56 22 S84 12, 96 24" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.6" />
                {LISTINGS.map((l) => {
                  const shown = results.some((r) => r.id === l.id);
                  const isFocus = focused === l.id || selected?.id === l.id;
                  return (
                    <g key={l.id} opacity={shown ? 1 : 0.18}>
                      {isFocus && <circle cx={l.x} cy={l.y} r="6" fill="none" stroke="#e7c9a3" strokeWidth="0.6" className="animate-pulse-ring" />}
                      <circle cx={l.x} cy={l.y} r={isFocus ? 2.6 : 1.8} fill={isFocus ? "#e7c9a3" : "rgba(231,201,163,0.6)"} />
                    </g>
                  );
                })}
              </svg>
              <ul className="mt-2 space-y-1.5">
                {results.slice(0, 4).map((l) => (
                  <li
                    key={l.id}
                    onMouseEnter={() => setFocused(l.id)}
                    onMouseLeave={() => setFocused(null)}
                    className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[0.74rem] transition-colors hover:bg-white/[0.04]"
                  >
                    <span className="truncate text-warm/85">{l.title}</span>
                    <span className="shrink-0 font-mono text-[9px] text-[#e7c9a3]">{currency(l.price)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#0e0d0c] p-4">
              <p className="font-mono text-[8.5px] tracking-[0.24em] text-steel uppercase">Private advisory</p>
              <p className="mt-2.5 text-[0.8rem] leading-relaxed text-metal">
                Off-market residences, viewing coordination and cross-border purchase support — handled by a named
                advisor.
              </p>
              <button
                type="button"
                onClick={() => setSelected(results[0] ?? LISTINGS[0])}
                className="mt-4 w-full cursor-pointer rounded-full border border-[#e7c9a3]/50 px-4 py-2.5 text-[0.7rem] font-bold tracking-[0.18em] text-[#e7c9a3] uppercase transition-colors hover:bg-[#e7c9a3] hover:text-void"
              >
                Request a viewing
              </button>
            </div>
          </div>
        </div>

        {/* Detail sheet */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            >
              <motion.div
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="max-h-full w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-[#0f0e0d] sm:rounded-3xl"
              >
                <div className="relative h-48 overflow-hidden sm:h-60">
                  {selected.photo ? (
                    <Image src="/images/projects/estatiq.svg" alt={selected.title} fill sizes="700px" className="object-cover" />
                  ) : (
                    <ArchitecturalArt tint={selected.tint} seed={3} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0d] via-[#0f0e0d]/30 to-transparent" />
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Close listing"
                    className="absolute top-4 right-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/50 text-warm backdrop-blur transition-colors hover:border-[#e7c9a3] hover:text-[#e7c9a3]"
                  >
                    <IconClose className="h-4 w-4" />
                  </button>
                </div>

                <div className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[8.5px] tracking-[0.24em] text-[#e7c9a3] uppercase">{selected.location}</p>
                      <h3 className="mt-2 font-display text-[clamp(1.6rem,4vw,2.4rem)] font-bold tracking-tight text-warm">
                        {selected.title}
                      </h3>
                    </div>
                    <p className="font-display text-[1.4rem] font-bold text-[#e7c9a3]">{currency(selected.price)}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {[`${selected.beds} bedrooms`, `${selected.baths} bathrooms`, `${selected.area} m² internal`, selected.type, `${selected.view} view`].map((a) => (
                      <span key={a} className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[8.5px] tracking-[0.16em] text-metal uppercase">
                        {a}
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 text-[0.9rem] leading-relaxed text-warm/78">{selected.blurb}</p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_0.8fr]">
                    <div>
                      <p className="font-mono text-[8.5px] tracking-[0.24em] text-steel uppercase">Amenities</p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {selected.amenities.map((a) => (
                          <li key={a} className="flex items-center gap-2 text-[0.82rem] text-metal">
                            <IconCheck className="h-3.5 w-3.5 shrink-0 text-[#e7c9a3]" />
                            {a}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.025] p-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e7c9a3]/15 font-display text-sm font-bold text-[#e7c9a3]">
                          AV
                        </span>
                        <div>
                          <p className="text-[0.82rem] font-semibold text-warm">Adrienne Vale</p>
                          <p className="font-mono text-[8px] tracking-[0.18em] text-steel uppercase">Senior advisor · 12 yrs</p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/8 bg-white/[0.025] p-4">
                      {enquirySent ? (
                        <div className="py-6 text-center">
                          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#e7c9a3]/15 text-[#e7c9a3]">
                            <IconCheck className="h-6 w-6" />
                          </span>
                          <p className="mt-4 font-display text-[1rem] font-bold text-warm">Enquiry sent</p>
                          <p className="mt-2 text-[0.78rem] leading-relaxed text-metal">
                            Adrienne will confirm a viewing window within one business day.
                          </p>
                        </div>
                      ) : (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            setEnquirySent(true);
                          }}
                          className="space-y-3"
                        >
                          <p className="font-mono text-[8.5px] tracking-[0.24em] text-steel uppercase">Arrange a viewing</p>
                          <input
                            required
                            placeholder="Full name"
                            aria-label="Full name"
                            className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-[0.8rem] text-warm placeholder:text-steel focus:border-[#e7c9a3]/60 focus:outline-none"
                          />
                          <input
                            required
                            type="email"
                            placeholder="Email"
                            aria-label="Email"
                            className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-[0.8rem] text-warm placeholder:text-steel focus:border-[#e7c9a3]/60 focus:outline-none"
                          />
                          <select
                            aria-label="Viewing preference"
                            className="w-full cursor-pointer rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 text-[0.8rem] text-warm focus:border-[#e7c9a3]/60 focus:outline-none"
                          >
                            {["In-person viewing", "Video walkthrough", "Send full dossier"].map((o) => (
                              <option key={o} className="bg-graphite">{o}</option>
                            ))}
                          </select>
                          <button
                            type="submit"
                            className="w-full cursor-pointer rounded-full bg-[#e7c9a3] px-4 py-3 text-[0.7rem] font-bold tracking-[0.18em] text-void uppercase transition-transform hover:scale-[1.02]"
                          >
                            Send enquiry
                          </button>
                          <p className="text-center font-mono text-[8px] tracking-[0.14em] text-steel uppercase">
                            Demonstration form · nothing is submitted
                          </p>
                        </form>
                      )}
                    </div>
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
