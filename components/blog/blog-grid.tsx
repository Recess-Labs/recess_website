"use client"

import { useState } from "react"
import { BLOG_CATEGORIES } from "@/lib/blog-categories"
import { BlogCard, type BlogCardData } from "@/components/blog/blog-card"

export function BlogGrid({ posts }: { posts: BlogCardData[] }) {
  const [active, setActive] = useState<string>("all")
  const categories = BLOG_CATEGORIES.filter((category) => posts.some((post) => post.categorySlug === category.slug))
  const filtered = active === "all" ? posts : posts.filter((post) => post.categorySlug === active)

  const chip = (value: string, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => setActive(value)}
      aria-pressed={active === value}
      className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active === value
          ? "border-foreground bg-foreground text-background"
          : "border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground"
      }`}
    >
      {label}
    </button>
  )

  return (
    <div className="flex flex-col gap-8">
      <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
        <div className="flex w-max gap-2 md:w-auto md:flex-wrap" role="group" aria-label="Filter posts by topic">
          {chip("all", "All posts")}
          {categories.map((category) => chip(category.slug, category.label))}
        </div>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <li key={post.slug}>
            <BlogCard post={post} />
          </li>
        ))}
      </ul>
    </div>
  )
}
