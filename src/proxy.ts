import { NextResponse, type NextRequest } from "next/server";
import { isServiceSlug, isSurvivor } from "@/lib/pseo-survivors";

/**
 * Every /{service}/{place} leaf 308s to its service hub.
 * One hop, matching intent. The hub is the page that takes the quote.
 * Retired URLs stay crawlable so Google can process the redirects.
 */
export function proxy(req: NextRequest) {
  const parts = req.nextUrl.pathname.split("/").filter(Boolean);
  if (parts.length === 1 && parts[0] === "home") {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url, 308);
  }
  if (parts[0] === "15-yard-dumpster") {
    const url = req.nextUrl.clone();
    url.pathname = "/dumpsters";
    return NextResponse.redirect(url, 308);
  }
  if (parts.length === 2) {
    const [service, place] = parts;
    if (isServiceSlug(service) && !isSurvivor(service, place)) {
      const url = req.nextUrl.clone();
      url.pathname = `/${service}`;
      return NextResponse.redirect(url, 308);
    }
  }
  return NextResponse.next();
}

export const config = {
  // Skip Next internals, the API, and any path with a file extension.
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
