import Link from "next/link"
import { ArrowRight, Check, ChevronDown, Languages, LifeBuoy, Lock, ShieldCheck } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { PRODUCTS, ProductBadge, ProductCards, type ProductKey } from "@/components/solutions/product"

export const TEAM_CHECK_URL = "https://pulse.withrecess.com"
export const TEAM_CHECK_LABEL = "Take the 3-minute team check"
export const CALL_MICROCOPY =
  "20 minutes. No pitch. Tell us what's happening with your staff, and we'll tell you honestly whether Recess can help."

type CtaLink = { label: string; href: string; external?: boolean }

const primaryBtn =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-7 font-serif text-base font-semibold text-background transition-colors hover:bg-foreground/90 sm:w-auto"
const secondaryBtn =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-foreground/20 bg-background px-7 font-serif text-base font-semibold text-foreground transition-colors hover:border-foreground/40 sm:w-auto"

function SmartLink({ link, className, children }: { link: CtaLink; className: string; children: React.ReactNode }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link href={link.href} className={className}>
      {children}
    </Link>
  )
}

export function SolutionHero({
  eyebrow,
  title,
  intro,
  secondary = { label: TEAM_CHECK_LABEL, href: TEAM_CHECK_URL, external: true },
  microcopy = CALL_MICROCOPY,
  product,
  visual,
}: {
  eyebrow: string
  title: string
  intro: string
  secondary?: CtaLink
  microcopy?: string
  product?: ProductKey
  visual?: React.ReactNode
}) {
  return (
    <section className="bg-[#FDF0ED] pb-14 pt-10 lg:pb-24 lg:pt-20">
      <div
        className={`mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 ${visual ? "lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14" : ""}`}
      >
        <FadeInSection>
          <div className="flex max-w-3xl flex-col gap-5">
            {product ? (
              <ProductBadge product={product} />
            ) : (
              <p className="font-serif text-sm font-semibold text-accent">{eyebrow}</p>
            )}
            <h1 className="text-balance font-serif text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <Link href="/get-started" className={primaryBtn}>
                Talk to our team
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <SmartLink link={secondary} className={secondaryBtn}>
                {secondary.label}
              </SmartLink>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{microcopy}</p>
          </div>
        </FadeInSection>
        {visual ? <FadeInSection>{visual}</FadeInSection> : null}
      </div>
    </section>
  )
}

export function Section({
  id,
  tone = "plain",
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string
  tone?: "plain" | "tint"
  eyebrow?: string
  title: string
  intro?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section id={id} className={`${tone === "tint" ? "bg-[#F5F5FF]" : "bg-background"} scroll-mt-20 py-14 lg:py-20`}>
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 sm:px-6">
        <FadeInSection>
          <div className="flex max-w-3xl flex-col gap-4">
            {eyebrow ? <p className="font-serif text-sm font-semibold text-accent">{eyebrow}</p> : null}
            <h2 className="text-balance font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
            {intro ? <div className="flex flex-col gap-4 text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</div> : null}
          </div>
        </FadeInSection>
        {children ? <FadeInSection>{children}</FadeInSection> : null}
      </div>
    </section>
  )
}

export function ShiftTimeline({
  moments,
}: {
  moments: { time: string; text: string; product?: ProductKey }[]
}) {
  return (
    <ol className="flex max-w-3xl flex-col">
      {moments.map((m, i) => {
        const p = m.product ? PRODUCTS[m.product] : null
        const Icon = p?.icon
        return (
          <li key={m.time} className="relative flex gap-4 pb-6 last:pb-0 sm:gap-5">
            {i < moments.length - 1 ? (
              <span className="flow-line-y absolute bottom-0 left-[19px] top-11 w-0.5 rounded-full opacity-60" aria-hidden="true" />
            ) : null}
            <span
              className={`relative flex size-10 shrink-0 items-center justify-center rounded-full ${p ? p.tint : "bg-secondary"} ring-4 ring-[#F5F5FF]`}
              aria-hidden="true"
            >
              {Icon ? <Icon className="size-4 text-foreground" /> : <span className="size-2 rounded-full bg-accent" />}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-2 rounded-2xl bg-background p-4 shadow-sm sm:p-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="font-serif text-base font-bold text-foreground">{m.time}</p>
                {p ? (
                  <span className={`rounded-full ${p.tint} px-2.5 py-0.5 font-serif text-xs font-semibold text-foreground`}>
                    {p.short}
                  </span>
                ) : null}
              </div>
              <p className="text-pretty text-base leading-relaxed text-muted-foreground">{m.text}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function Steps({
  steps,
  product,
}: {
  steps: { title: string; body: string; product?: ProductKey }[]
  product?: ProductKey
}) {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {steps.map((s, i) => {
        const key = s.product ?? product
        const tint = key ? PRODUCTS[key].tint : "bg-foreground"
        const text = key ? "text-foreground" : "text-background"
        return (
        <li key={s.title} className="flex gap-4 rounded-2xl border border-border/50 bg-background p-6">
          <span
            className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tint} font-mono text-sm font-bold ${text}`}
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="font-serif text-lg font-bold text-foreground">{s.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{s.body}</p>
            {s.product ? (
              <p className="pt-1 font-serif text-sm font-semibold text-accent">{PRODUCTS[s.product].name}</p>
            ) : null}
          </div>
        </li>
        )
      })}
    </ol>
  )
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 rounded-xl border border-border/50 bg-background p-5">
          <Check className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
          <span className="leading-relaxed text-foreground">{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function ComparisonRows({
  leftLabel,
  rightLabel,
  rows,
  highlightLast = false,
}: {
  leftLabel: string
  rightLabel: string
  rows: [string, string][]
  highlightLast?: boolean
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/60 bg-background">
      <div className="hidden grid-cols-[2fr_3fr] gap-6 border-b border-border/60 bg-[#F0ECF5] px-6 py-4 md:grid">
        <p className="font-serif text-sm font-semibold text-foreground">{leftLabel}</p>
        <p className="font-serif text-sm font-semibold text-foreground">{rightLabel}</p>
      </div>
      <dl className="divide-y divide-border/60">
        {rows.map(([left, right], i) => {
          const highlight = highlightLast && i === rows.length - 1
          return (
            <div
              key={left}
              className={`grid gap-1.5 px-6 py-5 md:grid-cols-[2fr_3fr] md:gap-6 ${highlight ? "bg-[#F0ECF5]" : ""}`}
            >
              <dt className="font-serif font-bold text-foreground">{left}</dt>
              <dd className={`leading-relaxed ${highlight ? "font-medium text-foreground" : "text-muted-foreground"}`}>{right}</dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}

export function Reasons({ reasons }: { reasons: { title: string; body: string }[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {reasons.map((r) => (
        <li key={r.title} className="flex flex-col gap-2 rounded-2xl bg-background p-6">
          <h3 className="font-serif text-lg font-bold text-foreground">{r.title}</h3>
          <p className="leading-relaxed text-muted-foreground">{r.body}</p>
        </li>
      ))}
    </ul>
  )
}

const trustIcons = [Lock, ShieldCheck, LifeBuoy, Languages]

export function TrustList({ items }: { items: string[] }) {
  return (
    <ul className="flex max-w-3xl flex-col gap-4">
      {items.map((item, i) => {
        const Icon = trustIcons[i % trustIcons.length]
        return (
          <li key={item} className="flex items-start gap-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F0ECF5]" aria-hidden="true">
              <Icon className="size-4 text-foreground" />
            </span>
            <span className="pt-1.5 text-lg leading-relaxed text-foreground">{item}</span>
          </li>
        )
      })}
    </ul>
  )
}

export function Faqs({ faqs }: { faqs: { q: string; a: string }[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  return (
    <div className="max-w-3xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex flex-col divide-y divide-border/60 border-y border-border/60">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-lg font-semibold text-foreground [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="pb-5 text-pretty leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}

export function ThreeParts({ current }: { current?: ProductKey }) {
  return (
    <section className="bg-background py-14 lg:py-20">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 sm:px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground">Use one part, or all three.</h2>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Foundation gives managers a clear plan. Frontline Ally gives staff a reset. Signal shows you where to step in.
            </p>
          </div>
          <Link
            href="/solutions/implementation"
            className="inline-flex shrink-0 items-center gap-1.5 font-serif font-semibold text-foreground underline-offset-4 hover:underline"
          >
            See the full system
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ProductCards current={current} />
      </div>
    </section>
  )
}

export const PRIVACY_LINE =
  "Managers see how teams are doing overall. They never see who used Recess or what anyone shared. Check-ins are anonymous, and nothing is used for performance management."
export const SAFETY_LINE =
  "If a session brings something up, it stops and the person is taken straight to an emergency helpline and other support."
export const LANGUAGES_LINE = "Available in other languages on request. Low-bandwidth and offline versions are available."
export const SETUP_LINE = "Most organisations are up and running within a few weeks, including a training day."

export const COST_REASON = {
  title: "It's already costing you.",
  body: "Losing one care worker costs a UK provider more than £8,000 (Joseph Rowntree Foundation, 2026). Replacing a bedside nurse costs a US hospital about $60,090 (NSI Nursing Solutions, 2026).",
}
export const WAIT_REASON = {
  title: "It gets worse every shift you wait.",
  body: "Strain builds up. It's far easier to help someone after one hard week than after a hard year.",
}
