export type RegionId = "us" | "uk" | "eu" | "anz" | "intl"

export type Region = {
  id: RegionId
  path: string
  label: string
  name: string
  description: string
  locale: string
  moneyLocale: string
  currency: "USD" | "GBP" | "EUR"
  spelling: "us" | "uk"
  inName: string
  siteName: string
}

export const SITE_URL = "https://www.withrecess.com"

export const REGION_COOKIE = "recess_region"
export const GEO_COOKIE = "recess_geo"

export const REGIONS: Record<RegionId, Region> = {
  us: {
    id: "us",
    path: "/",
    label: "US",
    name: "US & Canada",
    description: "Health systems, school districts, police, fire and EMS. Includes Latin America and the Caribbean.",
    locale: "en-US",
    moneyLocale: "en-US",
    currency: "USD",
    spelling: "us",
    inName: "the US",
    siteName: "US site",
  },
  uk: {
    id: "uk",
    path: "/uk",
    label: "UK",
    name: "United Kingdom",
    description: "NHS trusts, care homes, schools and academy trusts, police forces, fire and rescue, and ambulance services.",
    locale: "en-GB",
    moneyLocale: "en-GB",
    currency: "GBP",
    spelling: "uk",
    inName: "the UK",
    siteName: "UK site",
  },
  eu: {
    id: "eu",
    path: "/eu",
    label: "EU",
    name: "Europe",
    description: "Health, care, education and emergency services across the EU, Ireland and Switzerland.",
    locale: "en-IE",
    moneyLocale: "en-IE",
    currency: "EUR",
    spelling: "uk",
    inName: "Europe",
    siteName: "Europe site",
  },
  anz: {
    id: "anz",
    path: "/anz",
    label: "ANZ",
    name: "Australia & New Zealand",
    description: "Aged care, health services, schools, disability services and emergency services. Pricing in US dollars.",
    locale: "en-AU",
    moneyLocale: "en-GB",
    currency: "USD",
    spelling: "uk",
    inName: "Australia & New Zealand",
    siteName: "Australia & New Zealand site",
  },
  intl: {
    id: "intl",
    path: "/intl",
    label: "Intl",
    name: "Africa, Asia & the Middle East",
    description: "Hospitals, care, education, emergency services and humanitarian field teams. Pricing in US dollars.",
    locale: "en-GB",
    moneyLocale: "en-GB",
    currency: "USD",
    spelling: "uk",
    inName: "your region",
    siteName: "Africa, Asia & Middle East site",
  },
}

export const REGION_ORDER: RegionId[] = ["us", "uk", "eu", "anz", "intl"]

const ANZ = new Set(["AU", "NZ"])

const EUROPE = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU",
  "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "CH",
])

const AMERICAS = new Set([
  "US", "CA", "MX", "GT", "BZ", "SV", "HN", "NI", "CR", "PA", "CO", "VE", "EC", "PE", "BO", "BR", "PY", "UY",
  "AR", "CL", "GY", "SR", "CU", "DO", "HT", "JM", "TT", "BS", "BB", "PR", "AG", "DM", "GD", "KN", "LC", "VC",
])

export function regionForCountry(country: string | null | undefined): RegionId | null {
  if (!country) return null
  const cc = country.toUpperCase()
  if (cc === "GB" || cc === "UK" || cc === "IM" || cc === "JE" || cc === "GG") return "uk"
  if (EUROPE.has(cc)) return "eu"
  if (AMERICAS.has(cc)) return "us"
  if (ANZ.has(cc)) return "anz"
  return "intl"
}

export function isRegionId(value: unknown): value is RegionId {
  return typeof value === "string" && value in REGIONS
}

export function regionFromPath(pathname: string): RegionId | null {
  if (pathname === "/") return "us"
  const first = pathname.split("/")[1]
  if (first === "uk" || first === "eu" || first === "anz" || first === "intl") return first
  return null
}

export const HOME_PATHS = new Set(["/", "/uk", "/eu", "/anz", "/intl"])

export function hreflangAlternates(region: RegionId) {
  return {
    canonical: REGIONS[region].path,
    languages: {
      "en-US": "/",
      "en-CA": "/",
      "en-GB": "/uk",
      "en-IE": "/eu",
      "en-AU": "/anz",
      "en-NZ": "/anz",
      "x-default": "/intl",
    },
  }
}

export function formatMoney(region: RegionId, amount: number) {
  const r = REGIONS[region]
  return new Intl.NumberFormat(r.moneyLocale, { style: "currency", currency: r.currency, maximumFractionDigits: 0 }).format(amount)
}

export function currencySymbol(region: RegionId) {
  const r = REGIONS[region]
  return (
    new Intl.NumberFormat(r.moneyLocale, { style: "currency", currency: r.currency })
      .formatToParts(0)
      .find((p) => p.type === "currency")?.value ?? "$"
  )
}
