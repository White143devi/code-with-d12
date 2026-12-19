"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/ui/Magnetic";
import { IconArrow } from "@/components/ui/Icons";

type Variant = "primary" | "ghost" | "outline" | "flame-outline";

const styles: Record<Variant, string> = {
  primary: "bg-flame text-void hover:text-void",
  ghost: "bg-white/5 text-warm hover:text-warm",
  outline: "border border-white/18 text-warm hover:border-flame/70",
  "flame-outline": "border border-flame/55 text-flame hover:text-void",
};

export function CtaButton({
  children,
  href,
  variant = "primary",
  className,
  external,
  onClick,
  magnetic = true,
  arrow = true,
  type,
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  magnetic?: boolean;
  arrow?: boolean;
  type?: "button" | "submit";
}) {
  const inner = (
    <span
      className={cn(
        "group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-[0.78rem] font-bold tracking-[0.16em] uppercase transition-colors duration-500 sm:px-7 sm:py-4 sm:text-[0.82rem]",
        styles[variant],
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-flame2 via-flame to-ember transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0"
      />
      <span className="relative z-10 flex items-center gap-3">
        {children}
        {arrow && (
          <IconArrow className="h-4 w-4 transition-transform duration-500 group-hover/btn:translate-x-1" />
        )}
      </span>
    </span>
  );

  const wrapped = magnetic ? <Magnetic strength={0.28}>{inner}</Magnetic> : inner;

  if (!href) {
    return (
      <button type={type ?? "button"} onClick={onClick} className="inline-block cursor-pointer">
        {wrapped}
      </button>
    );
  }

  if (external || href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel")) {
    return (
      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer noopener" className="inline-block">
        {wrapped}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className="inline-block">
      {wrapped}
    </Link>
  );
}
