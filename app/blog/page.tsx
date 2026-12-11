import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { SharedCTA } from "@/components/shared-cta"
import { BlogGrid } from "@/components/blog/blog-grid"
import { formatPostDate, type BlogCardData } from "@/components/blog/blog-card"
import { CategoryBadge } from "@/components/blog/category-badge"
import { getCategory, getPublishedPosts, SITE_URL } from "@/lib/blog"

export const metadata: Metadata = {
  title: { absolute: "Blog: Frontline Staff Wellbeing, EAPs and Burnout | Recess" },
  description:
    "Evidence-based guides on EAP alternatives, secondary traumatic stress, burnout and turnover for leaders of nurses, teachers, first responders and care staff.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: "The Recess Blog",
    description: "Burnout, secondary trauma, turnover and the support that actually reaches people.",
  },
}

export default async function BlogPage() {
  const posts = await getPublishedPosts()
  const cards: BlogCardData[] = posts.map((post) => {
    const category = getCategory(post.data.category)
    return {
      slug: post.slug,
      title: post.data.title,
      description: post.data.description ?? "",
      image: post.data.image ?? "/images/frontline-workers.jpg",
      imageAlt: post.data.imageAlt ?? "",
      categoryLabel: category.label,
      categorySlug: category.slug,
      date: post.data.date ?? "",
      readingTime: post.data.readingTime ?? 4,
      sectors: post.data.sectors,
    }
  })
  const lead = cards.find((card) => posts.find((post) => post.slug === card.slug)?.data.featured) ?? cards[0]
  const rest = cards.filter((card) => card.slug !== lead?.slug)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: "The Recess Blog",
    url: `${SITE_URL}/blog`,
    publisher: { "@type": "Organization", name: "Recess", url: SITE_URL },
    blogPost: cards.map((card) => ({
      "@type": "BlogPosting",
      headline: card.title,
      url: `${SITE_URL}/blog/${card.slug}`,
      datePublished: card.date,
    })),
  }

  return (
    <PageWrapper>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-12 sm:px-6 md:py-20">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="font-serif text-xs font-semibold uppercase tracking-widest text-accent">The Recess Blog</p>
            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-6xl">
              {"On the emotional cost of frontline work, and who's paying it."}
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
              Burnout, secondary trauma, turnover and the support that actually reaches people. Written for the people doing the work and the people responsible for them.
            </p>
          </div>

          {lead && (
            <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-background transition-shadow hover:shadow-xl md:flex-row">
              <div className="relative aspect-[16/10] md:aspect-auto md:w-1/2">
                <Image
                  src={lead.image || "/placeholder.svg"}
                  alt={lead.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-4 p-5 md:w-1/2 md:p-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-fit rounded-full bg-foreground px-3 py-1 text-xs font-semibold text-background">
                    Start here
                  </span>
                  <CategoryBadge slug={lead.categorySlug} label={lead.categoryLabel} />
                </div>
                <h2 className="font-serif text-2xl font-bold leading-snug text-foreground text-balance md:text-3xl">
                  <Link href={`/blog/${lead.slug}`} className="after:absolute after:inset-0">
                    {lead.title}
                  </Link>
                </h2>
                <p className="leading-relaxed text-muted-foreground">{lead.description}</p>
                <div className="mt-auto flex items-center justify-between gap-4 text-sm text-muted-foreground">
                  <span>
                    {formatPostDate(lead.date)} · {lead.readingTime} min read
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                    Read
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-14 sm:px-6 md:py-20">
          <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Browse by topic</h2>
          <BlogGrid posts={rest} />
        </div>
      </section>

      <SharedCTA />
    </PageWrapper>
  )
}
