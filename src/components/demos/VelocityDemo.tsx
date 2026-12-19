"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { DemoWindow, Pill } from "@/components/demos/kit";
import { IconCart, IconCheck, IconClose, IconArrow } from "@/components/ui/Icons";
import { currency } from "@/lib/utils";

type Art = "headphone" | "earbud" | "watch" | "speaker" | "keyboard" | "lamp";

type Product = {
  id: string;
  name: string;
  line: string;
  category: "Audio" | "Wearables" | "Desk";
  price: number;
  art: Art;
  photo?: string;
  finishes: string[];
  blurb: string;
  specs: { k: string; v: string }[];
};

const PRODUCTS: Product[] = [
  {
    id: "aurora-one",
    name: "Aurora One",
    line: "Reference over-ear",
    category: "Audio",
    price: 549,
    art: "headphone",
    photo: "/images/projects/velocity.svg",
    finishes: ["Graphite", "Ember Orange", "Champagne"],
    blurb:
      "Machined aluminium yokes, lambskin memory pads and a 40mm beryllium-coated driver. Adaptive cancellation tuned in real time to the room you are in.",
    specs: [
      { k: "Driver", v: "40mm beryllium-coated" },
      { k: "Battery", v: "42h playback" },
      { k: "Weight", v: "268 g" },
      { k: "Codecs", v: "LDAC · aptX Lossless" },
    ],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds Pro",
    line: "Compact in-ear",
    category: "Audio",
    price: 229,
    art: "earbud",
    finishes: ["Obsidian", "Bone"],
    blurb: "Six-mic array, spatial audio with head tracking and a pocket-sized charging case finished in brushed metal.",
    specs: [
      { k: "Mics", v: "6-array beamforming" },
      { k: "Battery", v: "9h + 27h case" },
      { k: "Rating", v: "IPX5" },
      { k: "Latency", v: "38 ms game mode" },
    ],
  },
  {
    id: "chrono-s2",
    name: "Chrono S2",
    line: "Titanium smartwatch",
    category: "Wearables",
    price: 689,
    art: "watch",
    finishes: ["Titanium", "Midnight"],
    blurb: "Grade-5 titanium case, sapphire crystal and a 14-day battery. Training, sleep and recovery in one quiet interface.",
    specs: [
      { k: "Case", v: "42mm grade-5 titanium" },
      { k: "Display", v: "LTPO AMOLED 2000 nits" },
      { k: "Battery", v: "14 days typical" },
      { k: "Sensors", v: "ECG · SpO₂ · dual-band GPS" },
    ],
  },
  {
    id: "monolith-360",
    name: "Monolith 360",
    line: "Room-filling speaker",
    category: "Audio",
    price: 899,
    art: "speaker",
    finishes: ["Graphite", "Sand"],
    blurb: "Anodised aluminium body with a 360° driver array and room correction that recalibrates every time you move it.",
    specs: [
      { k: "Output", v: "180 W peak" },
      { k: "Drivers", v: "4 × full-range + 2 × passive" },
      { k: "Streaming", v: "Wi-Fi 6E · AirPlay · Cast" },
      { k: "Finish", v: "Anodised aluminium" },
    ],
  },
  {
    id: "slate-75",
    name: "Slate 75",
    line: "Low-profile keyboard",
    category: "Desk",
    price: 259,
    art: "keyboard",
    finishes: ["Graphite", "Bone"],
    blurb: "Gasket-mounted, hot-swappable and wireless for three devices. Aluminium top plate, PBT keycaps, silent linear switches.",
    specs: [
      { k: "Layout", v: "75% · 82 keys" },
      { k: "Mount", v: "Gasket, hot-swap" },
      { k: "Battery", v: "4000 mAh · USB-C" },
      { k: "Connect", v: "BT ×3 · 2.4GHz · wired" },
    ],
  },
  {
    id: "halo-task",
    name: "Halo Task Light",
    line: "Adaptive desk lamp",
    category: "Desk",
    price: 349,
    art: "lamp",
    finishes: ["Graphite", "Champagne"],
    blurb: "Ambient-sensing LEDs that shift colour temperature through the day, with a weighted arm that stays exactly where you leave it.",
    specs: [
      { k: "Output", v: "1100 lm · CRI 97" },
      { k: "Range", v: "2200K – 5500K" },
      { k: "Sensor", v: "Ambient + presence" },
      { k: "Arm", v: "Weighted aluminium" },
    ],
  },
];

const CATEGORIES = ["All", "Audio", "Wearables", "Desk"] as const;

function ProductArt({ art, accent }: { art: Art; accent: string }) {
  const stroke = "rgba(247,243,237,0.82)";
  const common = { fill: "none", stroke, strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 120 120" className="h-28 w-28 drop-shadow-[0_10px_30px_rgba(0,0,0,0.6)]" aria-hidden>
      <defs>
        <linearGradient id={`g-${art}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {art === "headphone" && (
        <g {...common}>
          <path d="M28 74V56a32 32 0 0 1 64 0v18" />
          <rect x="20" y="68" width="16" height="30" rx="7" fill={`url(#g-${art})`} />
          <rect x="84" y="68" width="16" height="30" rx="7" fill={`url(#g-${art})`} />
        </g>
      )}
      {art === "earbud" && (
        <g {...common}>
          <circle cx="44" cy="52" r="16" fill={`url(#g-${art})`} />
          <path d="M44 68v22a8 8 0 0 0 8 8" />
          <circle cx="84" cy="76" r="12" fill={`url(#g-${art})`} />
          <path d="M84 88v10" />
        </g>
      )}
      {art === "watch" && (
        <g {...common}>
          <rect x="40" y="36" width="40" height="48" rx="12" fill={`url(#g-${art})`} />
          <path d="M52 36V22h16v14M52 84v14h16V84" />
          <path d="M60 52v12l8 5" />
        </g>
      )}
      {art === "speaker" && (
        <g {...common}>
          <rect x="38" y="20" width="44" height="80" rx="16" fill={`url(#g-${art})`} />
          <circle cx="60" cy="46" r="11" />
          <circle cx="60" cy="78" r="7" />
        </g>
      )}
      {art === "keyboard" && (
        <g {...common}>
          <rect x="16" y="42" width="88" height="40" rx="8" fill={`url(#g-${art})`} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3, 4, 5].map((c) => <circle key={`${r}-${c}`} cx={30 + c * 13} cy={54 + r * 11} r="2.4" />),
          )}
        </g>
      )}
      {art === "lamp" && (
        <g {...common}>
          <path d="M34 100h30M49 100V64" />
          <path d="M49 64 78 40" />
          <path d="M70 30l22 16-10 12-20-14z" fill={`url(#g-${art})`} />
        </g>
      )}
    </svg>
  );
}

type CartLine = { product: Product; finish: string; qty: number };

export default function VelocityDemo() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [sort, setSort] = useState<"featured" | "low" | "high">("featured");
  const [active, setActive] = useState<Product | null>(null);
  const [finish, setFinish] = useState(PRODUCTS[0].finishes[0]);
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [stage, setStage] = useState<"cart" | "checkout" | "done">("cart");

  const list = useMemo(() => {
    const filtered = category === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);
    if (sort === "low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "high") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [category, sort]);

  const subtotal = cart.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 24;

  function openProduct(p: Product) {
    setActive(p);
    setFinish(p.finishes[0]);
    setQty(1);
  }

  function addToCart() {
    if (!active) return;
    setCart((c) => {
      const idx = c.findIndex((l) => l.product.id === active.id && l.finish === finish);
      if (idx >= 0) {
        const copy = [...c];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
        return copy;
      }
      return [...c, { product: active, finish, qty }];
    });
    setActive(null);
    setStage("cart");
    setCartOpen(true);
  }

  return (
    <DemoWindow url="velocity.store" accent="#ff5a1f" badge="Interactive shop">
      <div className="relative min-h-[560px] bg-[#0b0b0f]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/6 px-4 py-3.5 sm:px-6">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-[1rem] font-bold tracking-[0.16em] text-warm uppercase">Velocity</span>
            <span className="font-mono text-[8px] tracking-[0.24em] text-flame uppercase">Concept store</span>
          </div>
          <div className="hidden items-center gap-5 font-mono text-[9px] tracking-[0.2em] text-metal uppercase sm:flex">
            {["Audio", "Wearables", "Desk", "Journal"].map((l) => (
              <span key={l} className="cursor-default transition-colors hover:text-warm">
                {l}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setStage("cart");
              setCartOpen(true);
            }}
            className="relative grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-white/12 text-warm transition-colors hover:border-flame hover:text-flame"
            aria-label="Open cart"
          >
            <IconCart className="h-4 w-4" />
            {cart.length > 0 && (
              <motion.span
                key={cart.length}
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-flame font-mono text-[8px] text-void"
              >
                {cart.reduce((n, l) => n + l.qty, 0)}
              </motion.span>
            )}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {active ? (
            /* ---------- Product detail ---------- */
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-6 p-4 sm:p-7 lg:grid-cols-2"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br from-graphite to-void">
                {active.photo ? (
                  <motion.div className="relative h-[320px] w-full overflow-hidden sm:h-[420px]">
                    <motion.div
                      className="absolute inset-0"
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Image src={active.photo} alt={active.name} fill sizes="50vw" className="object-cover" />
                    </motion.div>
                  </motion.div>
                ) : (
                  <div className="grid h-[320px] place-items-center sm:h-[420px]">
                    <ProductArt art={active.art} accent="#ff5a1f" />
                  </div>
                )}
                <span className="absolute top-4 left-4">
                  <Pill accent="#ff5a1f" tone="accent">
                    {active.line}
                  </Pill>
                </span>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="mb-4 inline-flex cursor-pointer items-center gap-2 font-mono text-[9px] tracking-[0.24em] text-metal uppercase transition-colors hover:text-flame"
                >
                  <IconArrow className="h-3.5 w-3.5 rotate-180" /> Back to collection
                </button>
                <h3 className="font-display text-[clamp(1.7rem,3.6vw,2.5rem)] font-bold tracking-tight text-warm uppercase">
                  {active.name}
                </h3>
                <p className="mt-2 font-display text-2xl font-bold text-flame">{currency(active.price)}</p>
                <p className="mt-4 max-w-md text-[0.88rem] leading-relaxed text-metal">{active.blurb}</p>

                <div className="mt-6">
                  <p className="font-mono text-[8.5px] tracking-[0.24em] text-steel uppercase">Finish</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {active.finishes.map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFinish(f)}
                        className={`cursor-pointer rounded-full border px-3.5 py-2 text-[0.74rem] transition-all ${
                          finish === f ? "border-flame bg-flame/12 text-flame" : "border-white/12 text-metal hover:border-white/30 hover:text-warm"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/8 bg-white/6">
                  {active.specs.map((s) => (
                    <div key={s.k} className="bg-[#0b0b0f] px-3.5 py-3">
                      <dt className="font-mono text-[8px] tracking-[0.2em] text-steel uppercase">{s.k}</dt>
                      <dd className="mt-1 text-[0.8rem] text-warm/85">{s.v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-3 rounded-full border border-white/12 px-3 py-2">
                    <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="cursor-pointer text-metal hover:text-flame" aria-label="Decrease quantity">
                      −
                    </button>
                    <span className="w-5 text-center font-mono text-[0.85rem] text-warm">{qty}</span>
                    <button type="button" onClick={() => setQty((q) => Math.min(9, q + 1))} className="cursor-pointer text-metal hover:text-flame" aria-label="Increase quantity">
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={addToCart}
                    className="group relative flex-1 cursor-pointer overflow-hidden rounded-full bg-flame px-6 py-3.5 text-[0.74rem] font-bold tracking-[0.18em] text-void uppercase"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-warm transition-transform duration-500 group-hover:translate-x-0" />
                    <span className="relative z-10">Add to cart — {currency(active.price * qty)}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ---------- Collection ---------- */
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="p-4 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategory(c)}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[9px] tracking-[0.18em] uppercase transition-all ${
                        category === c ? "border-flame bg-flame text-void" : "border-white/12 text-metal hover:border-white/30 hover:text-warm"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[8.5px] tracking-[0.2em] text-steel uppercase">{list.length} pieces</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as typeof sort)}
                    aria-label="Sort products"
                    className="cursor-pointer rounded-full border border-white/12 bg-transparent px-3 py-1.5 font-mono text-[9px] tracking-[0.14em] text-metal uppercase focus:outline-none"
                  >
                    <option value="featured" className="bg-graphite">Featured</option>
                    <option value="low" className="bg-graphite">Price ↑</option>
                    <option value="high" className="bg-graphite">Price ↓</option>
                  </select>
                </div>
              </div>

              <motion.div layout className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {list.map((p, i) => (
                    <motion.button
                      key={p.id}
                      layout
                      type="button"
                      onClick={() => openProduct(p)}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="group cursor-pointer overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-br from-graphite to-[#0b0b0f] p-3.5 text-left transition-colors hover:border-flame/45"
                    >
                      <div className="relative grid h-32 place-items-center overflow-hidden rounded-xl bg-black/30">
                        {p.photo ? (
                          <Image
                            src={p.photo}
                            alt={p.name}
                            fill
                            sizes="220px"
                            className="object-cover opacity-90 transition-transform duration-[1100ms] group-hover:scale-110"
                          />
                        ) : (
                          <motion.span className="transition-transform duration-700 group-hover:scale-110">
                            <ProductArt art={p.art} accent="#ff5a1f" />
                          </motion.span>
                        )}
                      </div>
                      <div className="mt-3 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-display text-[0.92rem] font-bold text-warm">{p.name}</p>
                          <p className="mt-0.5 truncate font-mono text-[8px] tracking-[0.18em] text-steel uppercase">{p.category}</p>
                        </div>
                        <span className="shrink-0 font-display text-[0.9rem] font-bold text-flame">{currency(p.price)}</span>
                      </div>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cart / checkout drawer */}
        <AnimatePresence>
          {cartOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setCartOpen(false)}
                className="absolute inset-0 z-20 bg-black/70 backdrop-blur-sm"
              />
              <motion.aside
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                className="absolute top-0 right-0 z-30 flex h-full w-full max-w-[330px] flex-col border-l border-white/10 bg-[#0d0d12]"
              >
                <div className="flex items-center justify-between border-b border-white/8 px-4 py-3.5">
                  <p className="font-display text-[0.95rem] font-bold tracking-[0.1em] text-warm uppercase">
                    {stage === "cart" ? "Your cart" : stage === "checkout" ? "Checkout" : "Order placed"}
                  </p>
                  <button type="button" onClick={() => setCartOpen(false)} aria-label="Close cart" className="cursor-pointer text-metal hover:text-flame">
                    <IconClose className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto px-4 py-4">
                  {stage === "done" ? (
                    <div className="py-8 text-center">
                      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-flame/15 text-flame">
                        <IconCheck className="h-7 w-7" />
                      </span>
                      <p className="mt-5 font-display text-lg font-bold text-warm">Demonstration complete</p>
                      <p className="mt-2 text-[0.8rem] leading-relaxed text-metal">
                        In a live build this is where the payment intent confirms, the order is written to the database
                        and the fulfilment webhook fires.
                      </p>
                      <p className="mt-4 font-mono text-[9px] tracking-[0.2em] text-flame uppercase">Order V-2049-DEMO</p>
                    </div>
                  ) : cart.length === 0 ? (
                    <p className="py-10 text-center text-[0.82rem] text-metal">Your cart is empty. Add a piece from the collection.</p>
                  ) : (
                    <ul className="space-y-3">
                      {cart.map((l) => (
                        <li key={`${l.product.id}-${l.finish}`} className="flex gap-3 rounded-xl border border-white/8 bg-white/[0.025] p-3">
                          <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-black/40">
                            {l.product.photo ? (
                              <Image src={l.product.photo} alt={l.product.name} width={56} height={56} className="h-full w-full object-cover" />
                            ) : (
                              <span className="scale-[0.42]">
                                <ProductArt art={l.product.art} accent="#ff5a1f" />
                              </span>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.82rem] font-semibold text-warm">{l.product.name}</p>
                            <p className="font-mono text-[8px] tracking-[0.16em] text-steel uppercase">{l.finish}</p>
                            <div className="mt-2 flex items-center justify-between">
                              <div className="flex items-center gap-2 rounded-full border border-white/12 px-2 py-0.5">
                                <button
                                  type="button"
                                  aria-label="Decrease quantity"
                                  onClick={() =>
                                    setCart((c) =>
                                      c
                                        .map((x) =>
                                          x.product.id === l.product.id && x.finish === l.finish ? { ...x, qty: Math.max(0, x.qty - 1) } : x,
                                        )
                                        .filter((x) => x.qty > 0),
                                    )
                                  }
                                  className="cursor-pointer text-[0.7rem] text-metal hover:text-flame"
                                >
                                  −
                                </button>
                                <span className="font-mono text-[0.72rem] text-warm">{l.qty}</span>
                                <button
                                  type="button"
                                  aria-label="Increase quantity"
                                  onClick={() =>
                                    setCart((c) => c.map((x) => (x.product.id === l.product.id && x.finish === l.finish ? { ...x, qty: x.qty + 1 } : x)))
                                  }
                                  className="cursor-pointer text-[0.7rem] text-metal hover:text-flame"
                                >
                                  +
                                </button>
                              </div>
                              <span className="font-mono text-[0.78rem] text-flame">{currency(l.product.price * l.qty)}</span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {stage !== "done" && cart.length > 0 && (
                  <div className="border-t border-white/8 px-4 py-4">
                    <dl className="space-y-1.5 font-mono text-[0.75rem]">
                      <div className="flex justify-between text-metal">
                        <dt>Subtotal</dt>
                        <dd className="text-warm">{currency(subtotal)}</dd>
                      </div>
                      <div className="flex justify-between text-metal">
                        <dt>Shipping</dt>
                        <dd className="text-warm">{shipping === 0 ? "Free" : currency(shipping)}</dd>
                      </div>
                      <div className="flex justify-between border-t border-white/8 pt-2 text-[0.9rem]">
                        <dt className="text-warm">Total</dt>
                        <dd className="font-bold text-flame">{currency(subtotal + shipping)}</dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={() => setStage(stage === "cart" ? "checkout" : "done")}
                      className="mt-4 w-full cursor-pointer rounded-full bg-flame px-5 py-3 text-[0.72rem] font-bold tracking-[0.18em] text-void uppercase transition-transform hover:scale-[1.02]"
                    >
                      {stage === "cart" ? "Continue to checkout" : "Place demonstration order"}
                    </button>
                    {stage === "checkout" && (
                      <p className="mt-2.5 text-center font-mono text-[8px] tracking-[0.16em] text-steel uppercase">
                        No payment is processed · simulated flow
                      </p>
                    )}
                  </div>
                )}
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </div>
    </DemoWindow>
  );
}
