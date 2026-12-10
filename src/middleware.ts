import { NextResponse, type NextRequest } from "next/server";

/*
 * Passes the URL language tree to src/app/global-not-found.tsx, which has no
 * root layout and no access to the pathname. ES at the root, /en, /pl.
 */
export function middleware(request: NextRequest) {
  const p = request.nextUrl.pathname;
  const locale = p === "/en" || p.startsWith("/en/") ? "en" : p === "/pl" || p.startsWith("/pl/") ? "pl" : "es";
  const headers = new Headers(request.headers);
  headers.set("x-lps-locale", locale);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
