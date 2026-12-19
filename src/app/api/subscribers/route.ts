import { db } from "@/db";
import { sql } from "drizzle-orm";
import { subscribers } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }
  const raw = (body ?? {}) as Record<string, unknown>;
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase().slice(0, 220) : "";
  const interest = typeof raw.interest === "string" ? raw.interest.trim().slice(0, 120) : null;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return Response.json({ ok: false, error: "Enter a valid email address" }, { status: 422 });
  }

  try {
    await db
      .insert(subscribers)
      .values({ email, interest })
      .onConflictDoNothing();
    const result = await db.execute(sql`select count(*)::int as total from subscribers`);
    const rows = (result as { rows?: Array<{ total?: number }> }).rows ?? [];
    return Response.json({ ok: true, total: rows[0]?.total ?? null });
  } catch (err) {
    console.error("[subscribers] insert failed", err);
    return Response.json({ ok: false, error: "Could not subscribe right now" }, { status: 500 });
  }
}
