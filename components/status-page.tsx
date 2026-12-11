import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const helpfulLinks = [
  { label: "How Recess works", href: "/how-recess-works" },
  { label: "Read the blog", href: "/blog" },
  { label: "The science", href: "/science" },
  { label: "Talk to our team", href: "/get-started" },
]

export function StatusPage({
  eyebrow,
  title,
  body,
  actions,
  showLinks = true,
}: {
  eyebrow: string
  title: string
  body: string
  actions: React.ReactNode
  showLinks?: boolean
}) {
  return (
    <section className="bg-lavender">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-16 md:py-24 lg:flex-row lg:gap-16">
        <div className="flex flex-1 flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 font-sans text-xs font-medium tracking-wide text-muted-foreground">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="font-serif text-4xl font-bold leading-tight text-foreground text-balance md:text-5xl">
            {title}
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty">{body}</p>
          <div className="flex flex-wrap items-center gap-3">{actions}</div>

          {showLinks && (
            <nav aria-label="Helpful links" className="mt-4 w-full max-w-lg border-t border-border pt-6">
              <p className="mb-3 text-sm font-medium text-foreground">Or try one of these</p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {helpfulLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between gap-2 rounded-lg bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                      <ArrowRight
                        className="size-4 text-accent transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <div className="w-full flex-1">
          <Image
            src="/images/status/lost-path.png"
            alt=""
            width={1280}
            height={800}
            priority
            className="h-auto w-full rounded-2xl"
          />
        </div>
      </div>
    </section>
  )
}

export function HomeButton() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      Back to the homepage
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  )
}
