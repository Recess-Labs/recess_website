import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { RegionSelector } from "@/components/regional/region-selector"
import { INDUSTRY_NAV } from "@/lib/industries"

type FooterLink = { label: string; href: string; external?: boolean }

const SOLUTIONS: FooterLink[] = [
  { label: "Recess Foundation\u2122", href: "/solutions/workforce-system" },
  { label: "Recess Frontline Ally\u2122", href: "/solutions/ally-app" },
  { label: "Recess Signal\u2122", href: "/solutions/dashboard" },
  { label: "Implementation", href: "/solutions/implementation" },
]

const COMPANY: FooterLink[] = [
  { label: "Our Science", href: "/science" },
  { label: "About", href: "/about" },
  { label: "Become a Champion", href: "/champions" },
  { label: "Emotional Risk Index", href: "https://pulse.withrecess.com", external: true },
]

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title} className="flex flex-col gap-4">
      <p className="font-serif text-xs font-semibold uppercase tracking-widest text-mint">{title}</p>
      <ul className="flex flex-col gap-1">
        {links.map((link) => {
          const className =
            "group inline-flex items-center gap-1.5 py-1.5 text-[15px] text-primary-foreground/75 transition-colors hover:text-primary-foreground"
          return (
            <li key={link.href}>
              {link.external ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
                  {link.label}
                  <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <Link href={link.href} className={className}>
                  {link.label}
                  <ArrowRight
                    className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 pb-10 pt-14 sm:px-6 md:pt-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          <div className="flex flex-col gap-4 lg:w-64 lg:shrink-0">
            <Link href="/" aria-label="Recess home" className="w-fit">
              <Image
                src="/images/recess-logo-white.png"
                alt="Recess"
                width={160}
                height={50}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed text-primary-foreground/60 text-pretty">
              Emotional infrastructure for frontline workers.
            </p>
            <Link
              href="/get-started"
              className="mt-2 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full bg-mint px-5 py-3 font-serif text-sm font-semibold text-foreground transition-transform hover:scale-[1.02]"
            >
              Book a free strategy call
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-[1fr_1fr_2fr]">
            <FooterColumn title="Solutions" links={SOLUTIONS} />
            <FooterColumn title="Company" links={COMPANY} />

            <nav aria-label="Industries" className="col-span-2 flex flex-col gap-4 md:col-span-1">
              <p className="font-serif text-xs font-semibold uppercase tracking-widest text-mint">Industries</p>
              <ul className="flex flex-wrap gap-2">
                {INDUSTRY_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center rounded-full px-3.5 py-2 text-sm text-primary-foreground/80 ring-1 ring-primary-foreground/15 transition-colors hover:bg-primary-foreground hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-primary-foreground/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="order-last text-xs text-primary-foreground/45 md:order-none">&copy; {new Date().getFullYear()} Recess. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <RegionSelector variant="footer" />
            <Link href="/privacy" className="text-xs text-primary-foreground/55 transition-colors hover:text-primary-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-primary-foreground/55 transition-colors hover:text-primary-foreground">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
