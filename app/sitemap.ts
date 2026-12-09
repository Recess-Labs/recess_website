import type { MetadataRoute } from "next"
import { getPublishedPosts, SITE_URL } from "@/lib/blog"
import { INDUSTRIES } from "@/lib/industries"
import { REGIONS, hreflangAlternates, type RegionId } from "@/lib/regions"

const LAST_SITE_UPDATE = new Date("2026-12-09")

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/how-recess-works", priority: 0.9, changeFrequency: "monthly" },
  { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
  { path: "/solutions/frontline-ally", priority: 0.9, changeFrequency: "monthly" },
  { path: "/solutions/signal", priority: 0.9, changeFrequency: "monthly" },
  { path: "/solutions/foundation", priority: 0.9, changeFrequency: "monthly" },
  { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
  { path: "/science", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/white-papers", priority: 0.6, changeFrequency: "monthly" },
  { path: "/podcast", priority: 0.6, changeFrequency: "weekly" },
  { path: "/resources", priority: 0.5, changeFrequency: "monthly" },
  { path: "/get-started", priority: 0.7, changeFrequency: "yearly" },
  { path: "/champions", priority: 0.5, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
]

function absoluteLanguages(region: RegionId) {
  const { languages } = hreflangAlternates(region)
  return Object.fromEntries(Object.entries(languages).map(([lang, path]) => [lang, `${SITE_URL}${path === "/" ? "" : path}`]))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts()

  const regionalHomes: MetadataRoute.Sitemap = (Object.keys(REGIONS) as RegionId[]).map((region) => ({
    url: `${SITE_URL}${REGIONS[region].path === "/" ? "" : REGIONS[region].path}`,
    lastModified: LAST_SITE_UPDATE,
    changeFrequency: "weekly",
    priority: region === "us" ? 1 : 0.9,
    alternates: { languages: absoluteLanguages(region) },
  }))

  const staticPages: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: LAST_SITE_UPDATE,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  const industryPages: MetadataRoute.Sitemap = INDUSTRIES.map((industry) => ({
    url: `${SITE_URL}/industries/${industry.slug}`,
    lastModified: LAST_SITE_UPDATE,
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  const blogPosts: MetadataRoute.Sitemap = posts.map((post) => {
    const data = post.data as { date?: string; updated?: string }
    const modified = data.updated ?? data.date
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: modified ? new Date(modified) : LAST_SITE_UPDATE,
      changeFrequency: "monthly",
      priority: 0.7,
    }
  })

  return [...regionalHomes, ...staticPages, ...industryPages, ...blogPosts]
}
