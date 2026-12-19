export const ADMIN_COOKIE = "cwd_studio_key";

export const ADMIN_KEY = process.env.ADMIN_KEY;

export function readKeyCookie(header: string | null) {
  if (!header) return null;
  const parts = header.split(";").map((p) => p.trim());
  for (const part of parts) {
    const [k, ...rest] = part.split("=");
    if (k === ADMIN_COOKIE) return decodeURIComponent(rest.join("="));
  }
  return null;
}

export function isAuthorized(request: Request) {
  return ADMIN_KEY !== undefined && readKeyCookie(request.headers.get("cookie")) === ADMIN_KEY;
}
