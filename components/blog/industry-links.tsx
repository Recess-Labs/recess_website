import Link from "next/link"
import { ArrowUpRight, Brain, GraduationCap, HandHeart, House, type LucideIcon, Siren, Stethoscope } from "lucide-react"
import type { IndustryLink } from "@/lib/blog"
import { cn } from "@/lib/utils"

const INDUSTRY_STYLE: Record<string, { icon: LucideIcon; tone: string }> = {
  hospitals: { icon: Stethoscope, tone: "bg-sky" },
  schools: { icon: GraduationCap, tone: "bg-butter" },
  emergency: { icon: Siren, tone: "bg-rose" },
  "social-work": { icon: HandHeart, tone: "bg-peach" },
  "behavioral-health": { icon: Brain, tone: "bg-lilac" },
  "care-homes": { icon: House, tone: "bg-mint" },
}

export function IndustryLinks({ industries }: { industries: IndustryLink[] }) {
  if (industries.length === 0) return null
  return (
    <section aria-labelledby="sector-links" className="mt-14 flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <p className="font-serif text-xs font-semibold uppercase tracking-widest text-accent">Built for your sector</p>
        <h2 id="sector-links" className="font-serif text-2xl font-bold leading-tight text-foreground text-balance md:text-3xl">
          See how Recess works where you work
        </h2>
      </div>
      <ul className={cn("grid gap-3", industries.length > 1 && "sm:grid-cols-2")}>
        {industries.map((industry) => {
          const style = INDUSTRY_STYLE[industry.key] ?? INDUSTRY_STYLE.hospitals
          const Icon = style.icon
          return (
            <li key={industry.href}>
              <Link
                href={industry.href}
                className="group flex h-full items-start gap-4 rounded-2xl border border-border bg-background p-4 transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-lg md:p-5"
              >
                <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-xl text-foreground", style.tone)}>
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="font-serif text-base font-semibold leading-snug text-foreground">{industry.label}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{industry.description}</span>
                </span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lavender text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
