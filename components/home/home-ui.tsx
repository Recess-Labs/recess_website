import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { SOURCES, TEAM_CHECK_LABEL, TEAM_CHECK_URL, BOOK_LABEL, BOOK_URL, type SourceId } from "@/lib/home-content"

export function shortSource(id: SourceId) {
  return SOURCES[id].name.split(/[:,]/)[0]
}

export function SourceLink({ id, className = "" }: { id: SourceId; className?: string }) {
  return (
    <a
      href={SOURCES[id].href}
      target="_blank"
      rel="noopener noreferrer"
      className={`underline decoration-current/30 underline-offset-2 transition-colors hover:decoration-current ${className}`}
    >
      {shortSource(id)}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function DeeperLink({ href, children, tone = "dark" }: { href: string; children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2 font-serif text-base font-semibold underline decoration-2 underline-offset-[6px] transition-colors ${
        tone === "dark" ? "text-foreground decoration-accent/40 hover:decoration-foreground" : "text-primary-foreground decoration-lilac/60 hover:decoration-primary-foreground"
      }`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  )
}

export function PrimaryCtas({ tone = "dark", reverse = false }: { tone?: "dark" | "light"; reverse?: boolean }) {
  const book = (
    <Link
      key="book"
      href={BOOK_URL}
      className={`inline-flex h-13 w-full items-center justify-center gap-2 rounded-full px-7 font-serif text-base font-semibold transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-auto ${
        tone === "dark" ? "bg-foreground text-primary-foreground" : "bg-primary-foreground text-foreground"
      }`}
    >
      {BOOK_LABEL}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  )
  const check = (
    <a
      key="check"
      href={TEAM_CHECK_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full px-5 py-2 text-center font-serif sm:px-7 text-base font-semibold transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-auto ${
        tone === "dark"
          ? "bg-background text-foreground ring-2 ring-inset ring-foreground/15 hover:ring-foreground/40"
          : "text-primary-foreground ring-2 ring-inset ring-primary-foreground/40 hover:ring-primary-foreground"
      }`}
    >
      <span className="text-balance sm:whitespace-nowrap">{TEAM_CHECK_LABEL}</span>
      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
  return <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{reverse ? [book, check] : [check, book]}</div>
}
