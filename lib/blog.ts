import { cms } from "@/lib/cms"
import { BLOG_CATEGORIES, type BlogCategorySlug } from "@/lib/blog-categories"

export const SITE_URL = "https://www.withrecess.com"

export type IndustryLink = { href: string; label: string; description: string; key: string }

const SECTOR_TO_INDUSTRY: Record<string, IndustryLink> = {
  "Hospitals and nursing": {
    key: "hospitals",
    href: "/industries/hospitals-acute-care",
    label: "Recess for hospitals",
    description: "Support nurses and clinicians after violence, deaths and long shifts.",
  },
  Schools: {
    key: "schools",
    href: "/industries/education",
    label: "Recess for schools",
    description: "Help teachers and support staff reset between hard days.",
  },
  "Public safety": {
    key: "emergency",
    href: "/industries/emergency-services",
    label: "Recess for emergency services",
    description: "On-shift resets for responders after high-threat calls.",
  },
  "Child welfare and social work": {
    key: "social-work",
    href: "/industries/social-work-child-protection",
    label: "Recess for social work",
    description: "Protect caseworkers from the weight of secondary trauma.",
  },
  "Behavioral health": {
    key: "behavioral-health",
    href: "/industries/mental-behavioural-health",
    label: "Recess for behavioral health",
    description: "Support for the people who hold everyone else's distress.",
  },
  "UK residential care": {
    key: "care-homes",
    href: "/industries/residential-social-care",
    label: "Recess for care homes",
    description: "Wellbeing that reaches care staff on every shift pattern.",
  },
}

const ALL_SECTOR_KEYS = ["Hospitals and nursing", "Child welfare and social work", "Behavioral health", "Schools"]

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
  const keys = sectors.includes("All sectors") ? ALL_SECTOR_KEYS : sectors
  return keys.map((sector) => SECTOR_TO_INDUSTRY[sector]).filter(Boolean)
}

const BLOCK_SYNTAX = /^(\s*[-*+>#|!]|\s*\d+\.\s|---|\*\*[^*]+\*\*\s*$)/

function isShortStatement(block: string) {
  const text = block.trim()
  return !text.includes("\n") && text.length <= 200 && !text.endsWith(":") && !BLOCK_SYNTAX.test(text)
}

/** Turns runs of three or more one-line paragraphs into a bulleted list so short statements read as points, not stray lines. */
export function toPointForm(markdown: string) {
  const blocks = markdown.split(/\n{2,}/)
  const output: string[] = []
  let run: string[] = []
  const flush = () => {
    if (run.length >= 3) output.push(run.map((line) => `- ${line.trim()}`).join("\n"))
    else output.push(...run)
    run = []
  }
  for (const block of blocks) {
    if (isShortStatement(block)) run.push(block)
    else {
      flush()
      output.push(block)
    }
  }
  flush()
  return output.join("\n\n")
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
