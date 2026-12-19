import { db } from "@/db";
import { eq } from "drizzle-orm";
import { enquiries } from "@/db/schema";
import { isAuthorized } from "@/lib/admin";

export const dynamic = "force-dynamic";

const STATUSES = ["new", "contacted", "qualified", "proposal", "won", "lost", "archive"];

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(request)) return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) return Response.json({ ok: false, error: "Invalid id" }, { status: 400 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }
  const status = typeof (body as Record<string, unknown>)?.status === "string" ? ((body as Record<string, string>).status ?? "") : "";
  if (!STATUSES.includes(status)) {
    return Response.json({ ok: false, error: `Status must be one of: ${STATUSES.join(", ")}` }, { status: 422 });
  }

  try {
    const [row] = await db.update(enquiries).set({ status }).where(eq(enquiries.id, numericId)).returning({ id: enquiries.id, status: enquiries.status });
    if (!row) return Response.json({ ok: false, error: "Enquiry not found" }, { status: 404 });
    return Response.json({ ok: true, row });
  } catch (err) {
    console.error("[enquiries:patch] failed", err);
    return Response.json({ ok: false, error: "Update failed" }, { status: 500 });
  }
}
