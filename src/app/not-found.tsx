import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { whatsappLink } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-void px-5 py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-flame/12 blur-[140px]"
      />
      <div className="relative max-w-2xl text-center">
        <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">Error 404 — route not found</p>
        <h1 className="mt-6 font-display text-[clamp(3rem,14vw,9rem)] leading-[0.85] font-bold tracking-[-0.05em] uppercase">
          LOST IN
          <br />
          <span className="flame-text">THE BUILD.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-md text-[0.98rem] leading-relaxed text-metal">
          This page does not exist — but seven concept systems and every capability we offer do. Pick a door below.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-flame px-6 py-3.5 text-[0.76rem] font-bold tracking-[0.16em] text-void uppercase"
          >
            Back to the studio
          </Link>
          <a
            href={whatsappLink("Hi CODE | WITH - D — I hit a broken link on your site and need help finding something.")}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-6 py-3.5 text-[0.76rem] font-bold tracking-[0.16em] text-warm uppercase transition-colors hover:border-flame hover:text-flame"
          >
            Ask on WhatsApp
          </a>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-2">
          {PROJECTS.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className="block rounded-full border border-white/10 px-3.5 py-2 font-mono text-[9px] tracking-[0.18em] text-metal uppercase transition-colors hover:border-flame/50 hover:text-flame"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
