"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, ChevronDown } from "lucide-react"
import { RegionSelector } from "@/components/regional/region-selector"
import { INDUSTRY_NAV } from "@/lib/industries"

const solutions = [
  { label: "Recess Foundation\u2122", href: "/solutions/foundation" },
  { label: "Recess Frontline Ally\u2122", href: "/solutions/frontline-ally" },
  { label: "Recess Signal\u2122", href: "/solutions/signal" },
  { label: "divider", href: "" },
  { label: "Full system & implementation", href: "/solutions" },
]

const industries = INDUSTRY_NAV

const resources = [
  { label: "Estimate your trauma exposure cost", href: "https://pulse.withrecess.com", external: true },
  { label: "Flow With Recess Podcast", href: "/podcast" },
  { label: "Blog", href: "/blog" },
  { label: "White Papers", href: "/white-papers" },
  { label: "divider", href: "" },
  { label: "Become a Recess Champion", href: "/champions" },
]

export function SiteNav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/60">
      <nav className="mx-auto max-w-7xl flex items-center justify-between px-6 h-16">
        {/* Logo - clickable to home */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/recess-logo-colour.png"
            alt="Recess"
            width={160}
            height={50}
            className="h-10 w-auto"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          <DropdownNavItem label="Solutions" items={solutions} active={pathname.startsWith("/solutions")} />
          <DropdownNavItem label="Industries" items={industries} active={pathname.startsWith("/industries")} />
          <NavItem label="How Recess Works" href="/how-recess-works" active={pathname === "/how-recess-works"} />
          <NavItem label="Our Science" href="/science" active={pathname === "/science"} />
          <NavItem label="About" href="/about" active={pathname === "/about"} />
          <DropdownNavItem label="Resources" items={resources} active={false} />
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-2">
          <RegionSelector />
          <Button asChild size="sm" className="rounded-full font-serif font-semibold px-5 bg-foreground text-background hover:bg-foreground/90">
            <Link href="/get-started">Talk to our team</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-1 lg:hidden">
        <RegionSelector />
        <button className="p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
        </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border/60 bg-background px-4 py-4 flex flex-col gap-1">
          <MobileGroup title="Solutions" active={pathname.startsWith("/solutions")}>
            <MobileItems items={solutions} pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          </MobileGroup>
          <MobileGroup title="Industries" active={pathname.startsWith("/industries")}>
            <MobileItems items={industries} pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          </MobileGroup>
          <MobileLink href="/how-recess-works" label="How Recess Works" pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          <MobileLink href="/science" label="Our Science" pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          <MobileLink href="/about" label="About" pathname={pathname} onNavigate={() => setMobileOpen(false)} />
          <MobileGroup title="Resources" active={false}>
            <MobileItems items={resources} pathname={pathname} onNavigate={() => setMobileOpen(false)} />
            <InGoodCompanyCard onNavigate={() => setMobileOpen(false)} />
          </MobileGroup>
          <Button asChild size="sm" className="rounded-full font-serif font-semibold mt-3 bg-foreground text-background">
            <Link href="/get-started" onClick={() => setMobileOpen(false)}>Talk to our team</Link>
          </Button>
        </div>
      )}
    </header>
  )
}

function NavItem({ label, href, active }: { label: string; href: string; active: boolean }) {
  return (
    <Link href={href} className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${active ? "text-foreground bg-[#F5F5FF]" : "text-muted-foreground hover:text-foreground hover:bg-[#F5F5FF]"}`}>
      {label}
    </Link>
  )
}

function DropdownNavItem({ label, href, items, active }: { label: string; href?: string; items: { label: string; href: string; note?: string; external?: boolean }[]; active: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {href ? (
        <Link href={href} className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${active ? "text-foreground bg-[#F5F5FF]" : "text-muted-foreground hover:text-foreground hover:bg-[#F5F5FF]"}`}>
          {label} <ChevronDown className="w-3 h-3" />
        </Link>
      ) : (
        <button className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${active ? "text-foreground bg-[#F5F5FF]" : "text-muted-foreground hover:text-foreground hover:bg-[#F5F5FF]"}`}>
          {label} <ChevronDown className="w-3 h-3" />
        </button>
      )}
      {open && (
        <div className="absolute top-full left-0 pt-1 z-50">
          <div className="bg-background border border-border rounded-xl shadow-lg p-2 min-w-[260px]">
            {items.map((item, i) =>
              item.label === "divider" ? (
                <div key={i} className="my-1 border-t border-border" />
              ) : (
                <div key={item.href}>
                  {item.external ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-[#F5F5FF] rounded-lg transition-colors">
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-[#F5F5FF] rounded-lg transition-colors" onClick={() => setOpen(false)}>
                      {item.label}
                    </Link>
                  )}
                </div>
              )
            )}
            {label === "Resources" && <InGoodCompanyCard onNavigate={() => setOpen(false)} />}
          </div>
        </div>
      )}
    </div>
  )
}

// Set this to the In Good Company series URL to make the card clickable.
const IN_GOOD_COMPANY_URL = ""

function InGoodCompanyCard({ onNavigate }: { onNavigate: () => void }) {
  const content = (
    <>
      <p className="text-sm font-serif font-semibold text-foreground">In Good Company</p>
      <p className="text-xs text-muted-foreground mt-0.5">From our CEO</p>
    </>
  )
  const cls = "mt-1 mx-2 block rounded-lg border border-border/40 bg-[#F5F5FF] p-3"
  return IN_GOOD_COMPANY_URL ? (
    <a href={IN_GOOD_COMPANY_URL} target="_blank" rel="noopener noreferrer" onClick={onNavigate} className={`${cls} transition-colors hover:bg-[#ECECFB]`}>
      {content}
    </a>
  ) : (
    <div className={cls}>{content}</div>
  )
}

const mobileRowBase =
  "flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors active:bg-[#ECECFB]"

function MobileLink({ href, label, pathname, onNavigate }: { href: string; label: string; pathname: string; onNavigate: () => void }) {
  const active = pathname === href
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`${mobileRowBase} ${active ? "bg-[#F5F5FF] text-foreground" : "text-foreground hover:bg-[#F5F5FF]"}`}
    >
      {label}
    </Link>
  )
}

function MobileItems({
  items,
  pathname,
  onNavigate,
}: {
  items: { label: string; href: string; external?: boolean }[]
  pathname: string
  onNavigate: () => void
}) {
  return (
    <>
      {items.map((item, i) => {
        if (item.label === "divider") return <div key={`d-${i}`} role="separator" className="mx-3 my-1 border-t border-border" />
        const active = pathname === item.href
        const cls = `block rounded-lg px-3 py-2.5 text-sm transition-colors active:bg-[#ECECFB] ${active ? "bg-[#F5F5FF] text-foreground font-medium" : "text-muted-foreground hover:bg-[#F5F5FF] hover:text-foreground"}`
        return item.external ? (
          <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onNavigate}>
            {item.label}
          </a>
        ) : (
          <Link key={item.href} href={item.href} className={cls} onClick={onNavigate} aria-current={active ? "page" : undefined}>
            {item.label}
          </Link>
        )
      })}
    </>
  )
}

function MobileGroup({ title, active, children }: { title: string; active: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(active)
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`${mobileRowBase} text-foreground hover:bg-[#F5F5FF] ${active && !open ? "bg-[#F5F5FF]" : ""}`}
      >
        {title}
        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="ml-3 mb-1 flex flex-col gap-0.5 pl-2">{children}</div>}
    </div>
  )
}
