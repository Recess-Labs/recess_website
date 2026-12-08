import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

export type BlogCardData = {
  slug: string
  title: string
  description: string
  image: string
  imageAlt: string
  categoryLabel: string
  categorySlug: string
  date: string
  readingTime: number
  sectors: string[]
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}

export function BlogCard({ post, priority = false }: { post: BlogCardData; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-shadow hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <Image
          src={post.image || "/placeholder.svg"}
          alt={post.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/95 px-3 py-1 text-xs font-medium text-foreground">
          {post.categoryLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
        <h3 className="font-serif text-lg font-semibold leading-snug text-foreground text-pretty md:text-xl">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2 text-xs text-muted-foreground">
          <span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            {" · "}
            {post.readingTime} min read
          </span>
          <ArrowUpRight
            className="size-4 shrink-0 text-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </article>
  )
}
