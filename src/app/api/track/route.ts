import { db } from "@/db";
import { projectViews } from "@/db/schema";
import { PROJECTS } from "@/data/projects";

export const dynamic = "force-dynamic";

/** Records an anonymous view of a concept-project page. No personal data is stored. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }
  const raw = (body ?? {}) as Record<string, unknown>;
  const slug = typeof raw.slug === "string" ? raw.slug.trim().slice(0, 80) : "";
  if (!PROJECTS.some((p) => p.slug === slug)) {
    return Response.json({ ok: false, error: "Unknown project slug" }, { status: 422 });
  }

  try {
    await db.insert(projectViews).values({
      slug,
      referrer: typeof raw.referrer === "string" ? raw.referrer.slice(0, 200) : null,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[track] insert failed", err);
    return Response.json({ ok: false, error: "Could not record view" }, { status: 500 });
  }
}
