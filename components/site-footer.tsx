import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { RegionSelector } from "@/components/regional/region-selector"
import { INDUSTRY_NAV } from "@/lib/industries"

type FooterLink = { label: string; href: string }

const SOLUTIONS: FooterLink[] = [
  { label: "Recess Foundation\u2122", href: "/solutions/foundation" },
  { label: "Recess Frontline Ally\u2122", href: "/solutions/frontline-ally" },
  { label: "Recess Signal\u2122", href: "/solutions/signal" },
  { label: "Full system & implementation", href: "/solutions/implementation" },
]

const COMPANY: FooterLink[] = [
  { label: "Our Science", href: "/science" },
  { label: "How Recess Works", href: "/how-recess-works" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Become a Champion", href: "/champions" },
]

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return <p className="font-serif text-xs font-semibold uppercase tracking-widest text-lilac">{children}</p>
}

function FooterLinkItem({ link }: { link: FooterLink }) {
  return (
    <li>
      <Link
        href={link.href}
        className="group inline-flex items-center gap-1.5 py-1 text-[15px] leading-snug text-primary-foreground/80 transition-colors hover:text-lilac"
      >
        {link.label}
        <ArrowUpRight
          className="size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
          aria-hidden="true"
        />
      </Link>
    </li>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 pb-8 pt-14 sm:px-6 md:gap-16 md:pt-20">
        <div className="flex flex-col gap-6 rounded-3xl bg-primary-foreground/[0.06] p-6 ring-1 ring-primary-foreground/10 md:flex-row md:items-end md:justify-between md:p-10">
          <div className="flex flex-col gap-3">
            <p className="font-serif text-xs font-semibold uppercase tracking-widest text-lilac">Ready when your team is</p>
            <p className="max-w-xl font-serif text-2xl font-semibold leading-tight text-balance md:text-4xl">
              Support your frontline team after the hardest shifts.
            </p>
          </div>
          <Link
            href="/get-started"
            className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-lilac px-6 py-3.5 font-serif text-sm font-semibold text-foreground transition-transform hover:scale-[1.02]"
          >
            Talk to our team
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          <div className="flex flex-col gap-4 lg:w-60 lg:shrink-0">
            <Link href="/" aria-label="Recess home" className="w-fit">
              <Image src="/images/recess-logo-white.png" alt="Recess" width={160} height={50} className="h-9 w-auto" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-primary-foreground/60 text-pretty">
              Emotional infrastructure for frontline workers.
            </p>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1fr_1fr_1.6fr]">
            <nav aria-label="Solutions" className="flex flex-col gap-4">
              <ColumnTitle>Solutions</ColumnTitle>
              <ul className="flex flex-col gap-1.5">
                {SOLUTIONS.map((link) => (
                  <FooterLinkItem key={link.href} link={link} />
                ))}
              </ul>
            </nav>
            <nav aria-label="Company" className="flex flex-col gap-4">
              <ColumnTitle>Company</ColumnTitle>
              <ul className="flex flex-col gap-1.5">
                {COMPANY.map((link) => (
                  <FooterLinkItem key={link.href} link={link} />
                ))}
              </ul>
            </nav>
            <nav aria-label="Industries" className="col-span-2 flex flex-col gap-4 md:col-span-1">
              <ColumnTitle>Industries</ColumnTitle>
              <ul className="flex flex-col gap-1.5">
                {INDUSTRY_NAV.map((item) => (
                  <FooterLinkItem key={item.href} link={item} />
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-primary-foreground/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="order-last text-xs text-primary-foreground/50 md:order-none">
            &copy; {new Date().getFullYear()} Recess. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <RegionSelector variant="footer" />
            <Link href="/privacy" className="text-xs text-primary-foreground/60 transition-colors hover:text-lilac">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-primary-foreground/60 transition-colors hover:text-lilac">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
