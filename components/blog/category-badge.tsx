import { getCategoryStyle } from "@/components/blog/category-style"

export function CategoryBadge({ slug, label, className = "" }: { slug: string; label: string; className?: string }) {
  const { icon: Icon, tone } = getCategoryStyle(slug)
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-foreground ${tone} ${className}`}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {label}
    </span>
  )
}
