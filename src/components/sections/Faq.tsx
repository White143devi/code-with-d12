"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FAQS } from "@/data/faq";
import { MaskedLines, Reveal } from "@/components/ui/Reveal";
import { whatsappLink } from "@/lib/site";
import { IconWhatsapp } from "@/components/ui/Icons";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative scroll-mt-24 overflow-hidden bg-void py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/4 -right-32 h-[26rem] w-[26rem] rounded-full bg-flame/7 blur-[140px]"
      />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">06 — Straight answers</p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase">
              <MaskedLines
                lines={[
                  <>QUESTIONS,</>,
                  <span key="b" className="flame-text">
                    ANSWERED
                  </span>,
                  <>STRAIGHT.</>,
                ]}
              />
            </h2>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-sm text-[0.96rem] leading-relaxed text-metal">
                No jargon, no inflated promises. If something is not a good fit we will tell you in the first reply.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <a
                href={whatsappLink("Hi CODE | WITH - D — I have a question about working together.")}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-white/15 px-5 py-3 text-[0.74rem] font-bold tracking-[0.16em] text-warm uppercase transition-colors hover:border-flame hover:text-flame"
              >
                <IconWhatsapp className="h-4 w-4 text-flame" /> Ask us anything
              </a>
            </Reveal>
          </div>

          <div className="divide-y divide-white/8 border-y border-white/8">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={Math.min(i * 0.04, 0.24)} y={16}>
                  <div>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full cursor-pointer items-start gap-5 py-6 text-left"
                    >
                      <span className={`mt-1 font-mono text-[10px] tracking-[0.2em] transition-colors ${isOpen ? "text-flame" : "text-steel"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`flex-1 font-display text-[clamp(1.05rem,2.3vw,1.5rem)] leading-snug font-bold transition-colors duration-400 ${
                          isOpen ? "text-flame" : "text-warm group-hover:text-warm/80"
                        }`}
                      >
                        {f.q}
                      </span>
                      <span
                        className={`mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                          isOpen ? "rotate-45 border-flame text-flame" : "border-white/15 text-metal group-hover:border-flame/60"
                        }`}
                        aria-hidden
                      >
                        +
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-7 pl-10 text-[0.94rem] leading-relaxed text-metal">{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
