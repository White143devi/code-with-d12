"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/** Brand loading transition: wordmark assembles, counter runs, curtain lifts. */
export default function Preloader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setDone(true);
      return;
    }
    const started = Date.now();
    const duration = 1500;
    const tick = () => {
      const p = Math.min((Date.now() - started) / duration, 1);
      setCount(Math.round(p * 100));
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 220);
    };
    requestAnimationFrame(tick);
  }, [reduce]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-void"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
          <div className="relative flex items-center gap-3">
            {["CODE", "|", "WITH", "- D"].map((part, i) => (
              <motion.span
                key={part}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.1 + i * 0.11, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={
                  part === "- D"
                    ? "font-display text-3xl font-bold text-flame sm:text-5xl"
                    : part === "|"
                      ? "font-display text-3xl text-steel sm:text-5xl"
                      : "font-display text-3xl font-bold text-warm sm:text-5xl"
                }
              >
                {part}
              </motion.span>
            ))}
          </div>
          <div className="relative mt-8 h-px w-56 overflow-hidden bg-white/12 sm:w-80">
            <motion.div
              className="absolute inset-y-0 left-0 bg-flame"
              initial={{ width: "0%" }}
              animate={{ width: `${count}%` }}
              transition={{ ease: "linear", duration: 0.1 }}
            />
          </div>
          <p className="relative mt-4 font-mono text-[10px] tracking-[0.4em] text-metal uppercase">
            {String(count).padStart(3, "0")} — Initializing studio
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
