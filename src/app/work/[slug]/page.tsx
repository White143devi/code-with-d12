import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, adjacentProjects, getProject } from "@/data/projects";
import DemoStage from "@/components/demos/DemoStage";
import ScrambleText from "@/components/ui/ScrambleText";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButton } from "@/components/ui/CtaButton";
import { whatsappLink, BRAND } from "@/lib/site";
import { IconArrowUpRight, IconCheck, IconCube, IconSparkle, IconWhatsapp } from "@/components/ui/Icons";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.name} — ${project.category}`,
    description: `${project.usp} ${project.concept.slice(0, 140)}`,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} — concept project by CODE | WITH - D`,
      description: project.usp,
      url: `/work/${project.slug}`,
      type: "article",
      images: [{ url: project.image, width: 1200, height: 800, alt: `${project.name} concept visual` }],
    },
    twitter: { card: "summary_large_image", title: project.name, description: project.uspShort },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = adjacentProjects(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    alternateName: project.category,
    description: project.concept,
    creator: { "@type": "Organization", name: BRAND.name },
    keywords: project.stack.flatMap((s) => s.items).join(", "),
    image: project.image,
    about: project.category,
    dateCreated: project.year,
    license: "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    isBasedOn: "Independent concept / demonstration project",
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ---------- Cinematic project hero ---------- */}
      <header className="noise relative min-h-[86svh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={project.image}
            alt={`${project.name} concept visual`}
            fill
            priority
            sizes="100vw"
            className="scale-105 object-cover opacity-60"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-void/85 via-void/60 to-void" />
        <div
          className="absolute inset-0 opacity-70"
          style={{ background: `radial-gradient(circle at 78% 24%, ${project.accentSoft}, transparent 55%)` }}
        />

        <div className="relative mx-auto flex min-h-[86svh] max-w-[1320px] flex-col justify-end px-5 pt-32 pb-14 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/15 bg-void/60 px-3.5 py-1.5 font-mono text-[9px] tracking-[0.24em] text-warm/85 uppercase backdrop-blur">
              {project.label}
            </span>
            <span className="font-mono text-[9px] tracking-[0.24em] text-metal uppercase">
              Project {project.index} / 07
            </span>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.8rem,11vw,8.5rem)] leading-[0.86] font-bold tracking-[-0.05em] uppercase">
            {project.name}
          </h1>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: project.accent }}>
                <ScrambleText text={project.category} speed={22} />
              </p>
              <p className="mt-4 max-w-2xl font-display text-[clamp(1.15rem,2.5vw,1.85rem)] leading-[1.25] font-medium text-warm/92">
                “{project.usp}”
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/8">
              {[
                { k: "Year", v: project.year },
                { k: "Type", v: "Independent showcase" },
                { k: "Role", v: project.role.split(",")[0] },
                { k: "Demonstration", v: "Live & interactive" },
              ].map((row) => (
                <div key={row.k} className="bg-void/85 px-4 py-3.5 backdrop-blur">
                  <dt className="font-mono text-[8.5px] tracking-[0.22em] text-steel uppercase">{row.k}</dt>
                  <dd className="mt-1 text-[0.82rem] leading-snug text-warm/88">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <CtaButton href="#demo" variant="primary">
              Launch the demo
            </CtaButton>
            <CtaButton href="/#contact" variant="outline">
              Build this for my business
            </CtaButton>
            <Link
              href="/work"
              className="group ml-1 inline-flex items-center gap-2 font-mono text-[9.5px] tracking-[0.24em] text-metal uppercase transition-colors hover:text-warm"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-flame group-hover:text-flame">
                ←
              </span>
              All projects
            </Link>
          </div>
        </div>
      </header>

      {/* ---------- Narrative + sticky rail ---------- */}
      <section className="relative bg-void py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            {/* Sticky rail */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <div className="rounded-[24px] border border-white/8 bg-graphite p-6">
                  <p className="font-mono text-[9px] tracking-[0.3em] uppercase" style={{ color: project.accent }}>
                    At a glance
                  </p>
                  <dl className="mt-5 space-y-4">
                    {[
                      { k: "Category", v: project.category },
                      { k: "Year", v: project.year },
                      { k: "Scope", v: project.role },
                      { k: "Status", v: "Concept · demonstration build" },
                    ].map((row) => (
                      <div key={row.k} className="border-b border-white/6 pb-3.5 last:border-0 last:pb-0">
                        <dt className="font-mono text-[8.5px] tracking-[0.22em] text-steel uppercase">{row.k}</dt>
                        <dd className="mt-1.5 text-[0.85rem] leading-snug text-warm/85">{row.v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6">
                    <p className="font-mono text-[8.5px] tracking-[0.22em] text-steel uppercase">Visual identity</p>
                    <ul className="mt-3 space-y-2">
                      {project.palette.map((c) => (
                        <li key={c.hex} className="flex items-center gap-3">
                          <span
                            className="h-7 w-7 shrink-0 rounded-lg border border-white/12"
                            style={{ background: c.hex }}
                          />
                          <span className="text-[0.78rem] text-warm/80">{c.name}</span>
                          <span className="ml-auto font-mono text-[0.72rem] text-metal">{c.hex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <p className="font-mono text-[8.5px] tracking-[0.22em] text-steel uppercase">Technology stack</p>
                    <div className="mt-3 space-y-3">
                      {project.stack.map((group) => (
                        <div key={group.group}>
                          <p className="text-[0.74rem] font-bold text-warm/85">{group.group}</p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {group.items.map((it) => (
                              <span
                                key={it}
                                className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[0.66rem] text-metal"
                              >
                                {it}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div
                  className="mt-5 rounded-[24px] border p-6"
                  style={{ borderColor: `${project.accent}33`, background: project.accentSoft }}
                >
                  <IconSparkle className="h-5 w-5" style={{ color: project.accent }} />
                  <p className="mt-4 font-display text-[1.05rem] leading-snug font-bold text-warm">Unique selling point</p>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-warm/80">{project.usp}</p>
                </div>
              </Reveal>
            </aside>

            {/* Long content */}
            <div className="space-y-14">
              <Reveal>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.3em] text-flame uppercase">Concept overview</p>
                  <p className="mt-5 font-display text-[clamp(1.2rem,2.6vw,1.75rem)] leading-[1.35] font-medium text-warm">
                    {project.concept}
                  </p>
                </div>
              </Reveal>

              <div className="grid gap-6 sm:grid-cols-2">
                <Reveal delay={0.05}>
                  <div className="h-full rounded-[22px] border border-white/8 bg-graphite p-6">
                    <p className="font-mono text-[9px] tracking-[0.28em] text-[#ff6b5a] uppercase">Problem statement</p>
                    <p className="mt-4 text-[0.92rem] leading-relaxed text-warm/80">{project.problem}</p>
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="h-full rounded-[22px] border border-white/8 bg-graphite p-6">
                    <p className="font-mono text-[9px] tracking-[0.28em] uppercase" style={{ color: project.accent }}>
                      Proposed solution
                    </p>
                    <p className="mt-4 text-[0.92rem] leading-relaxed text-warm/80">{project.solution}</p>
                  </div>
                </Reveal>
              </div>

              <Reveal>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.3em] text-flame uppercase">Target audience</p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {project.audience.map((a) => (
                      <span
                        key={a}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-[0.84rem] text-warm/85 transition-colors hover:border-white/25"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.3em] text-flame uppercase">Key features</p>
                  <div className="mt-6 grid gap-px overflow-hidden rounded-[22px] border border-white/8 bg-white/6 sm:grid-cols-2">
                    {project.features.map((f, i) => (
                      <div key={f.title} className="group bg-void p-6 transition-colors duration-500 hover:bg-graphite">
                        <div className="flex items-center justify-between">
                          <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.03]">
                            <IconCheck className="h-4 w-4" style={{ color: project.accent }} />
                          </span>
                          <span className="font-mono text-[9px] text-steel">{String(i + 1).padStart(2, "0")}</span>
                        </div>
                        <h3 className="mt-5 font-display text-[1.05rem] leading-snug font-bold text-warm">{f.title}</h3>
                        <p className="mt-2.5 text-[0.86rem] leading-relaxed text-metal">{f.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="rounded-[22px] border border-white/8 bg-graphite p-7">
                  <p className="font-mono text-[10px] tracking-[0.3em] text-flame uppercase">Design philosophy</p>
                  <p className="mt-5 max-w-3xl text-[0.98rem] leading-relaxed text-warm/82">{project.designPhilosophy}</p>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.3em] text-flame uppercase">Motion & interaction showcase</p>
                  <ul className="mt-6 space-y-3">
                    {project.motion.map((m, i) => (
                      <li key={m} className="flex items-start gap-4 rounded-2xl border border-white/8 bg-void px-5 py-4">
                        <span className="font-mono text-[10px] tracking-[0.2em]" style={{ color: project.accent }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[0.9rem] leading-relaxed text-warm/82">{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal>
                <div className="grid gap-5 sm:grid-cols-2">
                  {[
                    { icon: IconCube, k: "Desktop interface", v: project.interfaceNotes.desktop },
                    { icon: IconSparkle, k: "Mobile interface", v: project.interfaceNotes.mobile },
                  ].map((row) => (
                    <div key={row.k} className="rounded-[22px] border border-white/8 bg-void p-6">
                      <row.icon className="h-5 w-5" style={{ color: project.accent }} />
                      <p className="mt-4 font-display text-[1rem] font-bold text-warm">{row.k}</p>
                      <p className="mt-2.5 text-[0.87rem] leading-relaxed text-metal">{row.v}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Live demo ---------- */}
      <section id="demo" className="relative scroll-mt-24 overflow-hidden border-y border-white/8 bg-charcoal py-20 sm:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[60rem] -translate-x-1/2 rounded-full blur-[140px]"
          style={{ background: project.accentSoft }}
        />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color: project.accent }}>
                  Interactive demonstration
                </p>
                <h2 className="mt-5 font-display text-[clamp(1.9rem,5vw,3.6rem)] font-bold uppercase">
                  Use it. <span className="outline-text">Don&apos;t just look at it.</span>
                </h2>
              </div>
              <p className="max-w-md text-[0.94rem] leading-relaxed text-metal">
                This is a working interface built with real HTML, CSS and React state — not a mockup image. Click,
                filter, drag and type; the behaviour below is the behaviour we would ship.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <DemoStage project={project} />
          </Reveal>
        </div>
      </section>

      {/* ---------- CTA band ---------- */}
      <section className="relative overflow-hidden bg-void py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal>
            <div className="glass-strong relative overflow-hidden rounded-[28px] p-8 sm:p-12">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full blur-[100px]"
                style={{ background: project.accentSoft }}
              />
              <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.3em] text-flame uppercase">Next step</p>
                  <h2 className="mt-5 font-display text-[clamp(1.8rem,4.4vw,3rem)] font-bold uppercase">
                    Imagine {project.name.split(" ")[0]} <span className="flame-text">built around your business.</span>
                  </h2>
                  <p className="mt-5 max-w-xl text-[0.96rem] leading-relaxed text-metal">
                    This showcase is a concept we built to demonstrate capability. The real work is your version: your
                    data, your customers, your workflow, your brand.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <CtaButton href="/#contact">Discuss your project</CtaButton>
                  <CtaButton
                    href={whatsappLink(
                      `Hi CODE | WITH - D — I just saw the ${project.name} concept project on your site and I'd like something similar for my business.`,
                    )}
                    variant="flame-outline"
                  >
                    <IconWhatsapp className="h-4 w-4" /> WhatsApp us
                  </CtaButton>
                  <p className="mt-1 text-center font-mono text-[9px] tracking-[0.2em] text-steel uppercase">
                    {BRAND.whatsappNumber}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Prev / next ---------- */}
      <nav className="border-t border-white/8 bg-charcoal py-14" aria-label="Project navigation">
        <div className="mx-auto grid max-w-[1320px] gap-4 px-5 sm:px-8 md:grid-cols-2">
          {[
            { p: prev, dir: "Previous project", align: "items-start text-left" },
            { p: next, dir: "Next project", align: "items-end text-right md:justify-items-end" },
          ].map(({ p, dir, align }) => (
            <Link
              key={dir}
              href={`/work/${p.slug}`}
              className={`group relative flex flex-col gap-4 overflow-hidden rounded-[24px] border border-white/8 p-6 transition-colors hover:border-white/20 ${align} ${
                dir === "Next project" ? "md:items-end md:text-right" : ""
              }`}
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                <Image src={p.image} alt="" fill sizes="50vw" className="object-cover opacity-25 transition-transform duration-[1400ms] group-hover:scale-105" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/85 to-charcoal/60" />
              <span className="relative font-mono text-[9px] tracking-[0.28em] text-metal uppercase">{dir}</span>
              <span className="relative flex items-center gap-3">
                <span className="font-display text-[clamp(1.5rem,3.4vw,2.4rem)] font-bold tracking-tight text-warm uppercase">
                  {p.name}
                </span>
                <IconArrowUpRight className="h-5 w-5 text-flame transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              <span className="relative text-[0.82rem] text-metal">{p.category}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
