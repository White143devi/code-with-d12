"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>[]{}=+*#%";

/** Decodes text from random glyphs into the final string when it scrolls into view. */
export default function ScrambleText({
  text,
  className,
  speed = 34,
  startDelay = 0,
}: {
  text: string;
  className?: string;
  speed?: number;
  startDelay?: number;
}) {
  const [display, setDisplay] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      return;
    }

    let timer: number | undefined;
    let interval: number | undefined;

    const run = () => {
      let frame = 0;
      interval = window.setInterval(() => {
        frame += 1;
        const revealed = Math.floor(frame / 2);
        if (revealed >= text.length) {
          setDisplay(text);
          if (interval) window.clearInterval(interval);
          done.current = true;
          return;
        }
        setDisplay(
          text
            .split("")
            .map((ch, i) => {
              if (i < revealed || ch === " ") return ch;
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join(""),
        );
      }, speed);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !done.current) {
          done.current = true;
          io.disconnect();
          setDisplay(
            text
              .split("")
              .map((c) => (c === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
              .join(""),
          );
          timer = window.setTimeout(run, startDelay);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (timer) window.clearTimeout(timer);
      if (interval) window.clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
