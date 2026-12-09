import { NextResponse, type NextRequest } from "next/server"
import { GEO_COOKIE, REGIONS, REGION_COOKIE, isRegionId, regionForCountry } from "@/lib/regions"

// "/" is rewritten (never redirected) to the visitor's regional homepage, so the URL stays clean and
// crawlers still see each region at its own canonical path. A region the visitor picked always wins.
export function proxy(request: NextRequest) {
  const override = request.nextUrl.searchParams.get("geo")
  const country = (override ?? request.headers.get("x-vercel-ip-country") ?? "").toUpperCase()
  const picked = request.cookies.get(REGION_COOKIE)?.value
  const region = isRegionId(picked) ? picked : regionForCountry(country)

  const isBot = /bot|crawl|spider|slurp|bingpreview/i.test(request.headers.get("user-agent") ?? "")
  const target = !isBot && request.nextUrl.pathname === "/" && region && region !== "us" ? REGIONS[region].path : null

  const response = target ? NextResponse.rewrite(new URL(target, request.url)) : NextResponse.next()
  response.headers.set("Vary", "Cookie, X-Vercel-IP-Country")

  if (/^[A-Z]{2}$/.test(country) && request.cookies.get(GEO_COOKIE)?.value !== country) {
    response.cookies.set(GEO_COOKIE, country, {
      path: "/",
      maxAge: 60 * 60 * 24,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    })
  }
  return response
}

export const config = {
  matcher: ["/", "/uk", "/eu", "/anz", "/intl"],
}
