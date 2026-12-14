"use client"

import { useState } from "react"
import { BLOG_CATEGORIES } from "@/lib/blog-categories"
import { BlogCard, type BlogCardData } from "@/components/blog/blog-card"
import { getCategoryStyle } from "@/components/blog/category-style"

export function BlogGrid({ posts }: { posts: BlogCardData[] }) {
  const [active, setActive] = useState<string>("all")
  const categories = BLOG_CATEGORIES.filter((category) => posts.some((post) => post.categorySlug === category.slug))
  const filtered = active === "all" ? posts : posts.filter((post) => post.categorySlug === active)

  const tile = (value: string, label: string, count: number) => {
    const { icon: Icon, tone } = getCategoryStyle(value)
    const selected = active === value
    return (
      <button
        key={value}
        type="button"
        onClick={() => setActive(value)}
        aria-pressed={selected}
        className={`flex w-36 shrink-0 flex-col items-start gap-4 rounded-2xl border-2 p-3.5 text-left transition-all md:w-auto ${tone} ${
          selected ? "border-foreground shadow-md" : "border-transparent hover:border-foreground/25"
        }`}
      >
        <span
          className={`flex size-9 items-center justify-center rounded-full ${
            selected ? "bg-foreground text-background" : "bg-background/80 text-foreground"
          }`}
        >
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="font-serif text-sm font-semibold leading-snug text-foreground">{label}</span>
          <span className="text-xs text-foreground/65">
            {count} {count === 1 ? "post" : "posts"}
          </span>
        </span>
      </button>
    )
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="-mx-5 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
        <div
          className="flex w-max gap-3 md:grid md:w-auto md:grid-cols-4 lg:grid-cols-7"
          role="group"
          aria-label="Filter posts by topic"
        >
          {tile("all", "All posts", posts.length)}
          {categories.map((category) =>
            tile(category.slug, category.label, posts.filter((post) => post.categorySlug === category.slug).length),
          )}
        </div>
      </div>
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <li key={post.slug}>
            <BlogCard post={post} />
          </li>
        ))}
      </ul>
    </div>
  )
}
