import Link from "next/link";
import { BRAND, whatsappLink } from "@/lib/site";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import NewsletterForm from "@/components/layout/NewsletterForm";
import { IconArrowUpRight, IconGlobe, IconMail, IconWhatsapp } from "@/components/ui/Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-charcoal">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-25" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[70rem] -translate-x-1/2 rounded-full bg-flame/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 pt-20 pb-10 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">{BRAND.model}</p>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,5.4vw,3.6rem)] leading-[0.95]">
              LET&apos;S BUILD
              <br />
              <span className="flame-text">SOMETHING GREAT.</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink("Hi CODE | WITH - D, I'd like to discuss a project.")}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-flame px-6 py-3.5 text-[0.76rem] font-bold tracking-[0.16em] text-void uppercase"
              >
                <IconWhatsapp className="h-4 w-4" /> WhatsApp the studio
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 px-6 py-3.5 text-[0.76rem] font-bold tracking-[0.16em] text-warm uppercase transition-colors hover:border-flame hover:text-flame"
              >
                <IconMail className="h-4 w-4" /> {BRAND.email}
              </a>
            </div>
            <div className="mt-10">
              <p className="font-mono text-[10px] tracking-[0.3em] text-metal uppercase">Studio dispatch</p>
              <div className="mt-3">
                <NewsletterForm />
              </div>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <h3 className="font-mono text-[10px] tracking-[0.3em] text-metal uppercase">Capabilities</h3>
              <ul className="mt-5 space-y-2.5">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/#services`}
                      className="group flex items-start gap-1.5 text-[0.86rem] text-warm/75 transition-colors hover:text-flame"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-steel transition-colors group-hover:bg-flame" />
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[10px] tracking-[0.3em] text-metal uppercase">Concept work</h3>
              <ul className="mt-5 space-y-2.5">
                {PROJECTS.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/work/${p.slug}`}
                      className="group flex items-center gap-1.5 text-[0.86rem] text-warm/75 transition-colors hover:text-flame"
                    >
                      {p.name}
                      <IconArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[10px] tracking-[0.3em] text-metal uppercase">Studio</h3>
              <ul className="mt-5 space-y-2.5 text-[0.86rem] text-warm/75">
                {[
                  { label: "About", href: "/#about" },
                  { label: "Process", href: "/#process" },
                  { label: "Portfolio", href: "/work" },
                  { label: "Contact", href: "/#contact" },
                  { label: "Studio dashboard", href: "/admin" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-flame">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex items-start gap-2.5 text-[0.8rem] text-metal">
                <IconGlobe className="mt-0.5 h-4 w-4 shrink-0 text-flame" />
                <span>
                  Remote-first. Working across IST, GMT & EST overlaps with clients on every continent.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="edge-fade mt-16 overflow-hidden">
          <p className="outline-text select-none text-center font-display text-[clamp(2.6rem,15.5vw,15rem)] leading-[0.8] font-bold tracking-[-0.04em] whitespace-nowrap">
            CODE | WITH - D
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-white/8 pt-7 text-[0.74rem] text-metal md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {BRAND.name}. {BRAND.tagline}
          </p>
          <p className="max-w-xl leading-relaxed">
            All seven portfolio pieces are original <span className="text-warm/85">concept / demonstration projects</span>{" "}
            built in-house to showcase capability. They are not client engagements and no real customer data or results
            are implied.
          </p>
          <a href="#home" className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase">
            Back to top
            <span className="grid h-7 w-7 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-flame group-hover:text-flame">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
