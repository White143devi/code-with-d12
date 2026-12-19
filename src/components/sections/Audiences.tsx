"use client";

import { Reveal } from "@/components/ui/Reveal";
import { IconArrowUpRight, IconBuilding, IconCart, IconPulse, IconTarget, IconTerminal, IconUsers } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";

const AUDIENCES = [
  { label: "Startups & founders", icon: IconTerminal, need: "Speed to market, credible first product" },
  { label: "Small & medium business", icon: IconBuilding, need: "Systems that remove manual work" },
  { label: "Enterprises", icon: IconUsers, need: "Secure, scalable platform engineering" },
  { label: "E-commerce brands", icon: IconCart, need: "Conversion-led storefronts and retention" },
  { label: "Coaches & consultants", icon: IconTarget, need: "Funnels, booking and audience growth" },
  { label: "Agencies", icon: IconArrowUpRight, need: "White-label delivery capacity" },
  { label: "SaaS businesses", icon: IconPulse, need: "Product depth, activation and churn control" },
  { label: "Real estate companies", icon: IconBuilding, need: "Immersive listing and enquiry platforms" },
  { label: "Healthcare businesses", icon: IconUsers, need: "Accessible booking and patient engagement" },
  { label: "Global entrepreneurs", icon: IconTarget, need: "One partner across build and growth" },
];

export default function Audiences() {
  return (
    <section className="relative overflow-hidden border-y border-white/8 bg-graphite py-20 sm:py-24">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-20" aria-hidden />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div>
              <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">Who we build for</p>
              <h2 className="mt-5 max-w-2xl font-display text-[clamp(1.8rem,4.4vw,3.2rem)] font-bold uppercase">
                Ten kinds of business. <span className="flame-text">One engineering standard.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={whatsappLink("Hi CODE | WITH - D — I'd like to understand how you work with businesses like mine.")}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 px-5 py-3 text-[0.74rem] font-bold tracking-[0.16em] text-warm uppercase transition-colors hover:border-flame hover:text-flame"
            >
              Tell us your sector
              <IconArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-[26px] border border-white/8 bg-white/6 sm:grid-cols-2 lg:grid-cols-5">
          {AUDIENCES.map((a, i) => (
            <Reveal key={a.label} delay={Math.min(i * 0.04, 0.3)} y={18}>
              <div className="group h-full bg-graphite px-5 py-6 transition-colors duration-500 hover:bg-void">
                <a.icon className="h-5 w-5 text-flame transition-transform duration-500 group-hover:-translate-y-0.5" />
                <p className="mt-4 text-[0.88rem] leading-snug font-bold text-warm">{a.label}</p>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-metal">{a.need}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
