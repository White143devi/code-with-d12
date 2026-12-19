import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { desc, sql } from "drizzle-orm";
import { db } from "@/db";
import { enquiries, projectViews, subscribers } from "@/db/schema";
import { ADMIN_COOKIE, ADMIN_KEY } from "@/lib/admin";
import { PROJECTS } from "@/data/projects";
import AdminLogin, { LogoutButton } from "@/components/admin/AdminLogin";
import EnquiryTable, { type EnquiryRow } from "@/components/admin/EnquiryTable";
import { IconArrowUpRight, IconMail, IconPulse, IconUsers } from "@/components/ui/Icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Studio dashboard",
  description: "Internal conversion dashboard for CODE | WITH - D.",
  robots: { index: false, follow: false },
};

type Stats = {
  total: number;
  fresh: number;
  avgScore: number;
  hot: number;
  subscriberCount: number;
  views: { slug: string; count: number }[];
  rows: EnquiryRow[];
};

async function loadStats(): Promise<Stats | { error: string }> {
  try {
    const all = await db.select().from(enquiries).orderBy(desc(enquiries.createdAt)).limit(200);
    const subCount = await db.execute(sql`select count(*)::int as total from subscribers`);
    const viewRows = await db
      .select({ slug: projectViews.slug, count: sql<number>`count(*)::int` })
      .from(projectViews)
      .groupBy(projectViews.slug);

    const rows: EnquiryRow[] = all.map((r) => ({
      id: r.id,
      name: r.name,
      email: r.email,
      company: r.company,
      phone: r.phone,
      whatsapp: r.whatsapp,
      service: r.service,
      projectType: r.projectType,
      budget: r.budget,
      timeline: r.timeline,
      message: r.message,
      source: r.source,
      status: r.status,
      score: r.score,
      createdAt: r.createdAt.toISOString(),
    }));

    const scores = rows.map((r) => r.score ?? 0);
    const fresh = rows.filter((r) => r.status === "new").length;

    return {
      total: rows.length,
      fresh,
      avgScore: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
      hot: rows.filter((r) => (r.score ?? 0) >= 70).length,
      subscriberCount: ((subCount as unknown as { rows?: { total?: number }[] }).rows ?? [])[0]?.total ?? 0,
      views: viewRows.map((v) => ({ slug: v.slug, count: Number(v.count) })),
      rows,
    };
  } catch (err) {
    console.error("[admin] load failed", err);
    return { error: "Database unreachable — run `npx drizzle-kit push` to create the studio tables." };
  }
}

export default async function AdminPage() {
  const store = await cookies();
  const authorized = ADMIN_KEY !== undefined && store.get(ADMIN_COOKIE)?.value === ADMIN_KEY;

  if (!authorized) {
    const hint = ADMIN_KEY ? "Enter the server-configured ADMIN_KEY." : "Set ADMIN_KEY in the deployment environment to enable access.";
    return <AdminLogin hint={hint} />;
  }

  const stats = await loadStats();

  return (
    <div className="min-h-screen bg-void pt-32 pb-20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.4em] text-flame uppercase">Internal · noindex</p>
            <h1 className="mt-4 font-display text-[clamp(2rem,5.4vw,3.6rem)] font-bold uppercase">
              Studio <span className="flame-text">dashboard</span>
            </h1>
            <p className="mt-4 max-w-xl text-[0.94rem] leading-relaxed text-metal">
              Live conversion pipeline for CODE | WITH - D: every enquiry submitted on the public site, its
              qualification score, and one-click follow-up on email or WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 font-mono text-[9px] tracking-[0.2em] text-metal uppercase transition-colors hover:border-flame hover:text-flame"
            >
              Open public site <IconArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:rotate-45" />
            </Link>
            <LogoutButton />
          </div>
        </div>

        {"error" in stats ? (
          <div className="mt-12 rounded-[24px] border border-flame/35 bg-flame/8 p-8">
            <p className="font-display text-[1.3rem] font-bold text-warm">Dashboard data unavailable</p>
            <p className="mt-3 max-w-xl text-[0.9rem] leading-relaxed text-metal">{stats.error}</p>
          </div>
        ) : (
          <>
            <div className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-white/8 bg-white/6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: IconMail, k: "Enquiries received", v: String(stats.total), s: "all time", tone: "#ff5a1f" },
                { icon: IconPulse, k: "Awaiting first reply", v: String(stats.fresh), s: "status: new", tone: "#ffb877" },
                { icon: IconUsers, k: "High-intent briefs", v: String(stats.hot), s: "score ≥ 70", tone: "#35d6c4" },
                { icon: IconMail, k: "Newsletter list", v: String(stats.subscriberCount), s: "subscribers", tone: "#8b7dff" },
              ].map((c) => (
                <div key={c.k} className="bg-graphite px-6 py-7">
                  <c.icon className="h-5 w-5" style={{ color: c.tone }} />
                  <p className="mt-5 font-display text-[2.4rem] leading-none font-bold text-warm">{c.v}</p>
                  <p className="mt-2.5 text-[0.84rem] text-warm/75">{c.k}</p>
                  <p className="mt-1 font-mono text-[8.5px] tracking-[0.2em] text-steel uppercase">{c.s}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
              <section className="rounded-[24px] border border-white/8 bg-charcoal p-6 sm:p-8">
                <h2 className="font-display text-[1.3rem] font-bold uppercase">Enquiry pipeline</h2>
                <p className="mt-2 text-[0.86rem] text-metal">
                  Average qualification score across all briefs: <span className="text-flame">{stats.avgScore}/100</span>
                </p>
                <div className="mt-6">
                  <EnquiryTable rows={stats.rows} />
                </div>
              </section>

              <section className="rounded-[24px] border border-white/8 bg-charcoal p-6 sm:p-8">
                <h2 className="font-display text-[1.3rem] font-bold uppercase">Concept engagement</h2>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-metal">
                  Anonymous page views per demonstration project, recorded by the studio tracking endpoint.
                </p>
                <ul className="mt-6 space-y-3.5">
                  {PROJECTS.map((p) => {
                    const count = stats.views.find((v) => v.slug === p.slug)?.count ?? 0;
                    const max = Math.max(...stats.views.map((v) => v.count), 1);
                    return (
                      <li key={p.slug}>
                        <Link href={`/work/${p.slug}`} className="group block">
                          <div className="flex items-center justify-between gap-3">
                            <span className="truncate text-[0.84rem] text-warm/85 transition-colors group-hover:text-flame">
                              {p.name}
                            </span>
                            <span className="shrink-0 font-mono text-[0.78rem] text-metal">{count}</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/6">
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{ width: `${(count / max) * 100}%`, background: p.accent }}
                            />
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
