import { cms } from "@/lib/cms"
import { BLOG_CATEGORIES, type BlogCategorySlug } from "@/lib/blog-categories"

export const SITE_URL = "https://www.withrecess.com"

const SECTOR_TO_INDUSTRY: Record<string, { href: string; label: string }> = {
  "Hospitals and nursing": { href: "/industries/hospitals-acute-care", label: "Recess for hospitals" },
  Schools: { href: "/industries/education", label: "Recess for schools" },
  "Public safety": { href: "/industries/emergency-services", label: "Recess for emergency services" },
  "Child welfare and social work": {
    href: "/industries/social-work-child-protection",
    label: "Recess for social work",
  },
  "Behavioral health": { href: "/industries/mental-behavioural-health", label: "Recess for behavioral health" },
  "UK residential care": { href: "/industries/residential-social-care", label: "Recess for care homes" },
}

export async function getPublishedPosts() {
  const entries = await cms.getEntries("blog")
  return entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => ((a.data.date ?? "") < (b.data.date ?? "") ? 1 : -1))
}

export type BlogEntry = Awaited<ReturnType<typeof getPublishedPosts>>[number]

export async function getPost(slug: string) {
  const entry = await cms.getEntry("blog", slug)
  if (!entry || entry.data.status !== "published") return null
  return entry
}

export async function getAuthor(slug?: string) {
  if (!slug) return null
  return cms.getEntry("authors", slug)
}

export function getCategory(slug: BlogCategorySlug) {
  return BLOG_CATEGORIES.find((category) => category.slug === slug) ?? BLOG_CATEGORIES[0]
}

export function getIndustryLinks(sectors: string[]) {
  return sectors.map((sector) => SECTOR_TO_INDUSTRY[sector]).filter(Boolean)
}

export function getRelatedPosts(post: BlogEntry, posts: BlogEntry[], count = 3) {
  return posts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => {
      let score = candidate.data.category === post.data.category ? 3 : 0
      score += candidate.data.sectors.filter((sector) => post.data.sectors.includes(sector)).length * 2
      if (candidate.body.includes(`/blog/${post.slug}`) || post.body.includes(`/blog/${candidate.slug}`)) score += 2
      return { candidate, score }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map(({ candidate }) => candidate)
}

export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
}

/** Splits the Markdown body at its `## ` headings so each section gets an anchor and the page can insert a CTA between sections. */
export function splitSections(markdown: string) {
  const sections: { heading: string | null; id: string | null; body: string }[] = []
  let current: { heading: string | null; id: string | null; lines: string[] } = { heading: null, id: null, lines: [] }
  for (const line of markdown.split("\n")) {
    if (line.startsWith("## ")) {
      sections.push({ heading: current.heading, id: current.id, body: current.lines.join("\n").trim() })
      const heading = line.slice(3).trim()
      current = { heading, id: slugifyHeading(heading), lines: [] }
    } else {
      current.lines.push(line)
    }
  }
  sections.push({ heading: current.heading, id: current.id, body: current.lines.join("\n").trim() })
  return sections.filter((section) => section.heading || section.body)
}
