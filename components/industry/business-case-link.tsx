import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SHARED } from "@/lib/industries"

export function BusinessCaseLink({ label, tone = "dark" }: { label: string; tone?: "dark" | "light" }) {
  const styles =
    tone === "dark"
      ? "text-foreground decoration-foreground/30 hover:decoration-foreground"
      : "text-primary-foreground decoration-primary-foreground/40 hover:decoration-primary-foreground"
  return (
    <Link
      href={SHARED.businessCaseHref}
      className={`group inline-flex min-h-11 items-center justify-center font-serif font-semibold underline underline-offset-4 transition-colors sm:justify-start ${styles}`}
    >
      {label}
      <ArrowUpRight className="ml-1 size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  )
}
