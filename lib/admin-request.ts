import type { NextRequest } from "next/server";

/** Require browser writes to originate from this site's actual request host. */
export function sameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  try {
    const source = new URL(origin);
    const protocol = process.env.VERCEL ? "https:" : new URL(request.url).protocol;
    return source.host.toLowerCase() === host.toLowerCase() && source.protocol === protocol;
  } catch { return false; }
}
