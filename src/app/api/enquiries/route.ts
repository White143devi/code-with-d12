import { db } from "@/db";
import { desc, eq } from "drizzle-orm";
import { enquiries } from "@/db/schema";
import { isAuthorized } from "@/lib/admin";

export const dynamic = "force-dynamic";

const MAX = 4000;

function str(v: unknown, max = 200) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function score(input: { budget: string; message: string; whatsapp: boolean; company: string; phone: string }) {
  let s = 20;
  if (input.budget.includes("40,000")) s += 34;
  else if (input.budget.includes("15,000")) s += 28;
  else if (input.budget.includes("7,500")) s += 22;
  else if (input.budget.includes("3,000")) s += 16;
  else if (input.budget.includes("1,000")) s += 10;
  else if (input.budget.includes("Not sure")) s += 4;
  s += Math.min(26, Math.round(input.message.length / 40));
  if (input.whatsapp) s += 8;
  if (input.company) s += 6;
  if (input.phone) s += 6;
  return Math.max(1, Math.min(100, s));
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const raw = (body ?? {}) as Record<string, unknown>;
  const name = str(raw.name, 160);
  const email = str(raw.email, 200);
  const message = str(raw.message, MAX);
  const service = str(raw.service, 120);
  const budget = str(raw.budget, 80);

  if (name.length < 2) return Response.json({ ok: false, error: "Name is required" }, { status: 422 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return Response.json({ ok: false, error: "A valid email is required" }, { status: 422 });
  if (!service) return Response.json({ ok: false, error: "Service is required" }, { status: 422 });
  if (!budget) return Response.json({ ok: false, error: "Budget range is required" }, { status: 422 });
  if (message.length < 12)
    return Response.json({ ok: false, error: "Please describe the project (min 12 characters)" }, { status: 422 });

  const payload = {
    name,
    email,
    message,
    service,
    budget,
    company: str(raw.company, 180) || null,
    phone: str(raw.phone, 60) || null,
    whatsapp: raw.whatsapp === true,
    projectType: str(raw.projectType, 140) || null,
    timeline: str(raw.timeline, 80) || null,
    source: str(raw.source, 120) || "website",
  };

  try {
    const qualification = score({
      budget: payload.budget,
      message: payload.message,
      whatsapp: payload.whatsapp,
      company: payload.company ?? "",
      phone: payload.phone ?? "",
    });

    const [row] = await db
      .insert(enquiries)
      .values({ ...payload, score: qualification })
      .returning({ id: enquiries.id });

    const year = new Date().getFullYear();
    const reference = `CWD-${year}-${String(row?.id ?? 1).padStart(4, "0")}`;

    return Response.json({ ok: true, reference, score: qualification });
  } catch (err) {
    console.error("[enquiries] insert failed", err);
    return Response.json({ ok: false, error: "Could not store the enquiry. Please try WhatsApp." }, { status: 500 });
  }
}

/** Admin read endpoint — requires the studio key cookie. */
export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return Response.json({ ok: false, error: "Unauthorized — sign in at /admin with the studio key" }, { status: 401 });
  }
  const url = new URL(request.url);
  const status = url.searchParams.get("status");
  const limit = Math.min(Number(url.searchParams.get("limit") ?? 100), 500);

  const query = db.select().from(enquiries).$dynamic();
  if (status && status !== "all") query.where(eq(enquiries.status, status));
  const rows = await query.orderBy(desc(enquiries.createdAt)).limit(limit);

  return Response.json({ ok: true, count: rows.length, rows });
}
