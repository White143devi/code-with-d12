"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { BRAND, NAV_LINKS, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";
import { IconClose, IconMenu, IconWhatsapp, IconMail } from "@/components/ui/Icons";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  const href = (id: string) => (pathname === "/" ? `#${id}` : `/#${id}`);

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[70] flex justify-center px-3 pt-3 sm:px-5 sm:pt-5"
      >
        <nav
          className={cn(
            "relative flex w-full max-w-[1240px] items-center justify-between gap-4 rounded-full px-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-6",
            scrolled
              ? "glass-strong py-2.5 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.9)]"
              : "border border-transparent bg-transparent py-4",
          )}
          aria-label="Primary"
        >
          <Link href="/" className="group flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-[11px] bg-graphite2 ring-1 ring-white/10">
              <span className="absolute inset-0 bg-gradient-to-br from-flame/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative font-mono text-[11px] font-bold text-flame transition-colors duration-500 group-hover:text-void">
                D
              </span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[0.94rem] font-bold tracking-[0.02em] text-warm">
                CODE <span className="text-metal">|</span> WITH <span className="text-flame">- D</span>
              </span>
              <span className="mt-1 font-mono text-[8.5px] tracking-[0.34em] text-metal uppercase">
                Building what&apos;s next
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <Link
                  href={href(link.id)}
                  className={cn(
                    "relative block rounded-full px-4 py-2 text-[0.76rem] font-semibold tracking-[0.12em] uppercase transition-colors duration-300",
                    active === link.id && pathname === "/" ? "text-void" : "text-metal hover:text-warm",
                  )}
                >
                  {active === link.id && pathname === "/" && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-flame"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href={href("contact")}
              className="group relative hidden overflow-hidden rounded-full bg-flame px-5 py-2.5 text-[0.72rem] font-bold tracking-[0.16em] text-void uppercase sm:inline-flex"
            >
              <span className="absolute inset-0 -translate-x-full bg-warm transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
              <span className="relative z-10">Let&apos;s Talk</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/12 text-warm transition-colors hover:border-flame hover:text-flame lg:hidden"
            >
              {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>

          <motion.span
            style={{ scaleX: progress }}
            className="absolute bottom-0 left-6 right-6 h-[2px] origin-left rounded-full bg-gradient-to-r from-flame via-flame2 to-ember"
          />
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[65] flex flex-col bg-void/97 backdrop-blur-2xl lg:hidden"
          >
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
            <div className="relative flex-1 overflow-y-auto px-6 pt-28 pb-10">
              <ul className="space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={href(link.id)}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 border-b border-white/8 py-4"
                    >
                      <span className="font-mono text-[10px] text-flame">0{i + 1}</span>
                      <span className="font-display text-4xl font-bold tracking-tight text-warm">{link.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-10 space-y-3"
              >
                <Link
                  href={href("contact")}
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-flame px-6 py-4 text-center text-sm font-bold tracking-[0.16em] text-void uppercase"
                >
                  Let&apos;s build something great
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={whatsappLink("Hi CODE | WITH - D, I found your website and I'd like to discuss a project.")}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-white/12 px-4 py-3.5 text-xs font-semibold tracking-wide text-warm"
                  >
                    <IconWhatsapp className="h-4 w-4 text-flame" /> WhatsApp
                  </a>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/12 px-4 py-3.5 text-xs font-semibold tracking-wide text-warm"
                  >
                    <IconMail className="h-4 w-4 text-flame" /> Email
                  </a>
                </div>
                <p className="pt-3 text-center font-mono text-[10px] tracking-[0.2em] text-metal uppercase">
                  {BRAND.whatsappNumber} · Remote worldwide
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
