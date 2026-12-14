import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, BadgeCheck, ExternalLink, Sparkles } from "lucide-react"
import { Content } from "v0-cms/react"
import { PageWrapper } from "@/components/page-wrapper"
import { SharedCTA } from "@/components/shared-cta"
import { BlogCard, formatPostDate } from "@/components/blog/blog-card"
import { FrontlineAllyBand, InlineCta } from "@/components/blog/article-cta"
import { CategoryBadge } from "@/components/blog/category-badge"
import { StickyCta } from "@/components/regional/sticky-cta"
import { IndustryLinks } from "@/components/blog/industry-links"
import {
  getAuthor,
  getCategory,
  getIndustryLinks,
  getPost,
  getPublishedPosts,
  getRelatedPosts,
  SITE_URL,
  splitSections,
  toPointForm,
} from "@/lib/blog"

const PROSE = "blog-prose text-[1.0625rem] leading-[1.75] text-foreground/85 md:text-lg md:leading-[1.8]"

const LIST_LEAD_IN = /^(\s*(?:[-*]|\d+\.)\s+)(?!\*\*)([^:*\n[\]()]{2,60}):\s+/gm

function emphasiseLeadIns(markdown: string) {
  return toPointForm(markdown).replace(LIST_LEAD_IN, "$1**$2:** ")
}

export async function generateStaticParams() {
  const posts = await getPublishedPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: "Post not found | Recess" }
  const author = await getAuthor(post.data.author)
  const title = post.data.seoTitle ?? `${post.data.title} | Recess`
  return {
    title: { absolute: title },
    description: post.data.description,
    keywords: [post.data.keyword, ...(post.data.tags ?? [])].filter(Boolean) as string[],
    alternates: { canonical: `/blog/${post.slug}` },
    authors: author ? [{ name: author.data.name }] : undefined,
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: post.data.title,
      description: post.data.description,
      images: post.data.image ? [{ url: post.data.image, alt: post.data.imageAlt ?? post.data.title }] : undefined,
      publishedTime: post.data.date,
      modifiedTime: post.data.updated ?? post.data.date,
      authors: author ? [author.data.name] : undefined,
      section: getCategory(post.data.category).label,
    },
    twitter: { card: "summary_large_image", title: post.data.title, description: post.data.description },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const [author, reviewer, allPosts] = await Promise.all([
    getAuthor(post.data.author),
    getAuthor(post.data.reviewer),
    getPublishedPosts(),
  ])
  const category = getCategory(post.data.category)
  const sections = splitSections(post.body)
  const toc = sections.filter((section) => section.heading)
  const ctaAfter = Math.max(1, Math.floor(sections.length / 2))
  const related = getRelatedPosts(post, allPosts)
  const industries = getIndustryLinks(post.data.sectors)
  const url = `${SITE_URL}/blog/${post.slug}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.data.title,
        description: post.data.description,
        abstract: post.data.answer,
        image: post.data.image ? `${SITE_URL}${post.data.image}` : undefined,
        datePublished: post.data.date,
        dateModified: post.data.updated ?? post.data.date,
        mainEntityOfPage: url,
        url,
        keywords: [post.data.keyword, ...(post.data.tags ?? [])].filter(Boolean).join(", "),
        articleSection: category.label,
        timeRequired: `PT${post.data.readingTime ?? 4}M`,
        inLanguage: "en",
        author: author
          ? { "@type": "Person", name: author.data.name, jobTitle: author.data.role, worksFor: { "@id": `${SITE_URL}#organization` } }
          : undefined,
        reviewedBy: reviewer ? { "@type": "Person", name: reviewer.data.name, jobTitle: reviewer.data.role } : undefined,
        publisher: { "@id": `${SITE_URL}#organization` },
        citation: post.data.sources.map((source) => ({ "@type": "CreativeWork", name: source.label, url: source.url })),
      },
      { "@type": "Organization", "@id": `${SITE_URL}#organization`, name: "Recess", url: SITE_URL, logo: `${SITE_URL}/images/recess-logo-colour.png` },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.data.title, item: url },
        ],
      },
      post.data.faqs.length
        ? {
            "@type": "FAQPage",
            mainEntity: post.data.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          }
        : null,
    ].filter(Boolean),
  }

  return (
    <PageWrapper>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <header className="bg-background">
          <div className="mx-auto flex max-w-3xl flex-col gap-5 px-5 pb-2 pt-8 sm:px-6 md:pt-14">
            <nav aria-label="Breadcrumb" className="text-sm text-foreground/70">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <li>
                  <Link href="/blog" className="hover:text-foreground">Blog</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <CategoryBadge slug={category.slug} label={category.label} />
                </li>
              </ol>
            </nav>
            <h1 className="font-serif text-[1.75rem] font-bold leading-[1.15] tracking-tight text-foreground text-balance sm:text-4xl md:text-5xl">
              {post.data.title}
            </h1>
            {post.data.description && (
              <p className="text-lg leading-relaxed text-foreground/75 text-pretty md:text-xl">{post.data.description}</p>
            )}
            <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              {author && (
                <div className="flex items-center gap-3">
                  {author.data.avatar && (
                    <Image
                      src={author.data.avatar || "/placeholder.svg"}
                      alt=""
                      width={44}
                      height={44}
                      className="size-11 rounded-full object-cover"
                    />
                  )}
                  <div className="flex flex-col text-sm">
                    <span className="font-semibold text-foreground">{author.data.name}</span>
                    <span className="text-foreground/65">
                      <time dateTime={post.data.date ?? ""}>{formatPostDate(post.data.date ?? "")}</time> · {post.data.readingTime ?? 4} min read
                    </span>
                  </div>
                </div>
              )}
              {reviewer && (
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-lavender px-3 py-1.5 text-xs text-foreground/75">
                  <BadgeCheck className="size-4 text-accent" aria-hidden="true" />
                  <span>
                    Clinically reviewed by <strong className="font-semibold text-foreground">{reviewer.data.name}</strong>
                  </span>
                </span>
              )}
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          {post.data.image && (
            <div className="relative mx-auto mt-6 aspect-[16/10] max-w-5xl overflow-hidden rounded-2xl bg-lavender md:mt-10 md:rounded-3xl">
              <Image
                src={post.data.image || "/placeholder.svg"}
                alt={post.data.imageAlt ?? ""}
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div className="flex flex-col gap-12 py-10 lg:flex-row lg:justify-center lg:gap-16 md:py-14">
            <div className="min-w-0 lg:max-w-[680px] lg:flex-1">
              <section
                aria-labelledby="short-answer"
                className="flex flex-col gap-3 rounded-2xl bg-foreground p-5 text-background md:p-7"
              >
                <h2 id="short-answer" className="inline-flex items-center gap-2 font-serif text-xs font-semibold uppercase tracking-widest text-lilac">
                  <Sparkles className="size-4" aria-hidden="true" />
                  The short answer
                </h2>
                <p className="text-base font-medium leading-relaxed md:text-lg">{post.data.answer}</p>
              </section>

              {toc.length > 2 && (
                <nav aria-label="In this article" className="mt-6 rounded-2xl bg-lavender p-5 lg:hidden">
                  <details>
                    <summary className="cursor-pointer font-serif font-semibold text-foreground">In this article</summary>
                    <ol className="mt-4 flex flex-col gap-3 text-sm">
                      {toc.map((item) => (
                        <li key={item.id}>
                          <a href={`#${item.id}`} className="text-muted-foreground hover:text-foreground">{item.heading}</a>
                        </li>
                      ))}
                    </ol>
                  </details>
                </nav>
              )}

              <div className="mt-8">
                {sections.map((section, index) => (
                  <div key={section.id ?? `intro-${index}`}>
                    {section.heading && (
                      <h2
                        id={section.id ?? undefined}
                        className="mt-14 scroll-mt-28 font-serif text-[1.5rem] font-bold leading-tight tracking-tight text-foreground text-balance md:text-[2rem]"
                      >
                        {section.heading}
                      </h2>
                    )}
                    {section.body && <Content markdown={emphasiseLeadIns(section.body)} className={PROSE} />}
                    {index === ctaAfter - 1 && sections.length > 3 && <InlineCta variant={post.data.cta} />}
                  </div>
                ))}
              </div>

              {post.data.faqs.length > 0 && (
                <section aria-labelledby="faq" className="mt-12 flex flex-col gap-4">
                  <h2 id="faq" className="scroll-mt-28 font-serif text-2xl font-bold text-foreground md:text-3xl">
                    Frequently asked questions
                  </h2>
                  <div className="flex flex-col gap-3">
                    {post.data.faqs.map((faq) => (
                      <details key={faq.question} className="group rounded-2xl bg-lavender p-5">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-foreground">
                          <h3 className="text-base leading-snug">{faq.question}</h3>
                          <span className="mt-0.5 text-xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                        </summary>
                        <p className="mt-3 leading-relaxed text-foreground/80">{faq.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>
              )}

              <IndustryLinks industries={industries} />

              {post.data.sources.length > 0 && (
                <section aria-labelledby="sources" className="mt-12 flex flex-col gap-3 border-t border-border pt-8">
                  <h2 id="sources" className="font-serif text-xl font-bold text-foreground">Sources</h2>
                  <ol className="flex list-decimal flex-col gap-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                    {post.data.sources.map((source) => (
                      <li key={source.url + source.label}>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground"
                        >
                          {source.label}
                          <ExternalLink className="ml-1 inline size-3" aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {author && (
                <section aria-label="About the author" className="mt-10 flex flex-col gap-4 rounded-2xl border border-border p-5 sm:flex-row md:p-7">
                  {author.data.avatar && (
                    <Image src={author.data.avatar || "/placeholder.svg"} alt="" width={64} height={64} className="size-16 shrink-0 rounded-full object-cover" />
                  )}
                  <div className="flex flex-col gap-1">
                    <p className="font-serif text-lg font-semibold text-foreground">{author.data.name}</p>
                    <p className="text-sm text-muted-foreground">{author.data.role}</p>
                    {author.data.bio && <p className="mt-1 text-sm leading-relaxed text-foreground/80">{author.data.bio}</p>}
                  </div>
                </section>
              )}
            </div>

            <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col">
              <div className="flex flex-col gap-6 lg:sticky lg:top-28">
                {toc.length > 2 && (
                  <nav aria-label="On this page" className="flex flex-col gap-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">On this page</p>
                    <ol className="flex flex-col gap-2 border-l border-border text-sm">
                      {toc.map((item) => (
                        <li key={item.id}>
                          <a href={`#${item.id}`} className="-ml-px block border-l-2 border-transparent pl-4 leading-snug text-muted-foreground hover:border-accent hover:text-foreground">
                            {item.heading}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <Link
                  href="/get-started"
                  className="inline-flex items-center justify-between gap-2 rounded-2xl bg-lavender px-4 py-3 font-serif text-sm font-semibold text-foreground transition-colors hover:bg-lilac"
                >
                  Talk to our team
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>

        <FrontlineAllyBand />
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related" className="bg-lavender/60">
          <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-6">
            <h2 id="related" className="font-serif text-2xl font-bold text-foreground md:text-3xl">Keep reading</h2>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => {
                const itemCategory = getCategory(item.data.category)
                return (
                  <li key={item.slug}>
                    <BlogCard
                      post={{
                        slug: item.slug,
                        title: item.data.title,
                        description: item.data.description ?? "",
                        image: item.data.image ?? "/images/frontline-workers.jpg",
                        imageAlt: item.data.imageAlt ?? "",
                        categoryLabel: itemCategory.label,
                        categorySlug: itemCategory.slug,
                        date: item.data.date ?? "",
                        readingTime: item.data.readingTime ?? 4,
                        sectors: item.data.sectors,
                      }}
                    />
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      <SharedCTA />
      {post.data.cta === "champions" ? (
        <StickyCta label="Become a Champion" href="/champions" />
      ) : (
        <StickyCta label="Talk to our team" href="/get-started" />
      )}
    </PageWrapper>
  )
}
