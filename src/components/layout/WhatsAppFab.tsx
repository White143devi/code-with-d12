"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { IconWhatsapp, IconClose } from "@/components/ui/Icons";

const QUICK = [
  "I need a new website or web app",
  "I want AI agents for my business",
  "I need business automation / CRM",
  "I want more leads & marketing growth",
];

export default function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-[80] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong w-[min(88vw,330px)] rounded-3xl p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[9.5px] tracking-[0.3em] text-flame uppercase">Direct line</p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-warm">Chat with the studio</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp panel"
                className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full border border-white/12 text-metal transition hover:text-flame"
              >
                <IconClose className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-2 text-[0.8rem] leading-relaxed text-metal">
              Typically replies within a few hours. Start with a quick context and we&apos;ll take it from there.
            </p>
            <div className="mt-4 space-y-2">
              {QUICK.map((q) => (
                <a
                  key={q}
                  href={whatsappLink(`Hi CODE | WITH - D — ${q}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3 text-[0.78rem] text-warm/85 transition-colors hover:border-flame/50 hover:text-warm"
                >
                  {q}
                  <IconWhatsapp className="h-4 w-4 shrink-0 text-flame opacity-60 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
            </div>
            <a
              href={whatsappLink("Hi CODE | WITH - D, I'd like to discuss a project.")}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-flame px-4 py-3 text-[0.72rem] font-bold tracking-[0.16em] text-void uppercase"
            >
              <IconWhatsapp className="h-4 w-4" /> Open WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close WhatsApp menu" : "Chat on WhatsApp"}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.6, pointerEvents: show ? "auto" : "none" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative grid h-14 w-14 cursor-pointer place-items-center rounded-full bg-flame text-void shadow-[0_16px_44px_-12px_rgba(255,90,31,0.75)] sm:h-15 sm:w-15"
      >
        <span className="absolute inset-0 rounded-full bg-flame/50 animate-pulse-ring" aria-hidden />
        <span className="relative">
          {open ? <IconClose className="h-6 w-6" /> : <IconWhatsapp className="h-7 w-7" />}
        </span>
      </motion.button>
    </div>
  );
}
