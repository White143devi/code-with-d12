import { ADMIN_COOKIE, ADMIN_KEY } from "@/lib/admin";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!ADMIN_KEY) {
    return Response.json({ ok: false, error: "Admin access is not configured" }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }
  const key = typeof (body as Record<string, unknown>)?.key === "string" ? ((body as Record<string, string>).key ?? "").trim() : "";

  if (key !== ADMIN_KEY) {
    return Response.json({ ok: false, error: "Incorrect studio key" }, { status: 401 });
  }

  const res = Response.json({ ok: true });
  res.headers.append(
    "Set-Cookie",
    `${ADMIN_COOKIE}=${encodeURIComponent(key)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 12}`,
  );
  return res;
}

export async function DELETE() {
  const res = Response.json({ ok: true });
  res.headers.append("Set-Cookie", `${ADMIN_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
  return res;
}
