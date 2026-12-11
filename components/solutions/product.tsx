import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BarChart3, Check, Shield, Smartphone, type LucideIcon } from "lucide-react"

export type ProductKey = "foundation" | "ally" | "signal"

type Product = {
  key: ProductKey
  num: string
  name: string
  short: string
  line: string
  href: string
  icon: LucideIcon
  tint: string
  ring: string
}

export const PRODUCTS: Record<ProductKey, Product> = {
  foundation: {
    key: "foundation",
    num: "01",
    name: "Recess Foundation\u2122",
    short: "Foundation",
    line: "A clear plan for managers",
    href: "/solutions/foundation",
    icon: Shield,
    tint: "bg-lilac",
    ring: "ring-lilac",
  },
  ally: {
    key: "ally",
    num: "02",
    name: "Recess Frontline Ally\u2122",
    short: "Frontline Ally",
    line: "A 10-minute reset for staff",
    href: "/solutions/frontline-ally",
    icon: Smartphone,
    tint: "bg-mint",
    ring: "ring-mint",
  },
  signal: {
    key: "signal",
    num: "03",
    name: "Recess Signal\u2122",
    short: "Signal",
    line: "An early warning for leaders",
    href: "/solutions/signal",
    icon: BarChart3,
    tint: "bg-sky",
    ring: "ring-sky",
  },
}

export const PRODUCT_ORDER: ProductKey[] = ["foundation", "ally", "signal"]

export function ProductBadge({ product, size = "md" }: { product: ProductKey; size?: "sm" | "md" }) {
  const p = PRODUCTS[product]
  const Icon = p.icon
  const big = size === "md"
  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`flex shrink-0 items-center justify-center rounded-2xl ${p.tint} ${big ? "size-12" : "size-9"}`}
        aria-hidden="true"
      >
        <Icon className={`text-foreground ${big ? "size-6" : "size-4"}`} />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-mono text-xs font-semibold tracking-widest text-accent">{p.num}</span>
        <span className={`font-serif font-bold text-foreground ${big ? "text-base" : "text-sm"}`}>{p.name}</span>
      </span>
    </span>
  )
}

function VisualFrame({ tint, label, children }: { tint: string; label: string; children: React.ReactNode }) {
  return (
    <figure className={`relative flex flex-col gap-4 overflow-hidden rounded-3xl ${tint} p-5 sm:p-7`}>
      {children}
      <figcaption className="text-xs text-foreground/60">{label}</figcaption>
    </figure>
  )
}

const planSteps = [
  { when: "Same shift", what: "Manager checks in with the person" },
  { when: "Day 2", what: "Follow-up conversation, using the plan" },
  { when: "Day 7", what: "Second check-in. Still struggling?" },
  { when: "If needed", what: "Clear route to more help" },
]

export function FoundationPlanVisual() {
  return (
    <VisualFrame tint="bg-lilac/60" label="What a Foundation plan looks like. Example only.">
      <div className="flex flex-col gap-4 rounded-2xl bg-background p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">After a hard incident</p>
            <p className="font-serif text-lg font-bold text-foreground">Support plan</p>
          </div>
          <span className="rounded-full bg-blush px-3 py-1 text-xs font-semibold text-foreground">Assault on shift</span>
        </div>
        <ol className="flex flex-col">
          {planSteps.map((s, i) => (
            <li key={s.when} className="relative flex gap-4 pb-4 last:pb-0">
              {i < planSteps.length - 1 ? (
                <span className="absolute left-3 top-7 h-full w-px bg-lilac" aria-hidden="true" />
              ) : null}
              <span
                className={`relative flex size-6 shrink-0 items-center justify-center rounded-full ${i < 2 ? "bg-foreground text-background" : "border-2 border-lilac bg-background text-foreground"}`}
                aria-hidden="true"
              >
                {i < 2 ? <Check className="size-3.5" /> : null}
              </span>
              <div className="flex flex-col">
                <p className="font-serif text-sm font-bold text-foreground">{s.when}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.what}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <p className="font-serif text-sm font-semibold text-foreground">Same steps, whoever is on shift.</p>
    </VisualFrame>
  )
}

export function AllyPhoneVisual() {
  return (
    <VisualFrame tint="bg-mint/50" label="Recess Frontline Ally on a staff member's phone.">
      <div className="mx-auto flex w-full max-w-xs flex-col items-center gap-4">
        <Image
          src="/images/recess-app-phone.png"
          alt="The Recess Frontline Ally app showing a weekly recovery chart and a button to start today's check-in"
          width={1394}
          height={1748}
          className="h-auto w-full"
          sizes="(min-width: 1024px) 320px, 80vw"
          priority
        />
        <ul className="flex flex-wrap justify-center gap-2">
          <li className="rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
            30-second check-in
          </li>
          <li className="rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold text-background shadow-sm">
            Adapts to each person
          </li>
          <li className="rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
            10-minute reset
          </li>
        </ul>
      </div>
    </VisualFrame>
  )
}

const teams = [
  { name: "Night team, Oak House", level: 82, trend: "Rising 3 weeks", state: "high" },
  { name: "Day team, Oak House", level: 46, trend: "Steady", state: "mid" },
  { name: "Weekend team, Elm Court", level: 58, trend: "Recovering", state: "mid" },
  { name: "Day team, Elm Court", level: 28, trend: "Steady", state: "low" },
] as const

const barColor = { high: "bg-foreground", mid: "bg-accent", low: "bg-lilac" }

export function SignalDashboardVisual() {
  return (
    <VisualFrame tint="bg-sky/70" label="Illustrative Signal view. Team results only, never individuals.">
      <div className="flex flex-col gap-4 rounded-2xl bg-background p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">This week</p>
            <p className="font-serif text-lg font-bold text-foreground">Team strain</p>
          </div>
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">4 teams</span>
        </div>
        <ul className="flex flex-col gap-3.5">
          {teams.map((t) => (
            <li key={t.name} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-foreground">{t.name}</span>
                <span className={`shrink-0 text-xs ${t.state === "high" ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                  {t.trend}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted" role="presentation">
                <div className={`h-full rounded-full ${barColor[t.state]}`} style={{ width: `${t.level}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-1 rounded-xl bg-blush p-4">
          <p className="font-serif text-sm font-bold text-foreground">Suggested next step</p>
          <p className="text-sm leading-relaxed text-foreground/80">
            Night team, Oak House: hold a team check-in this week and review the rota.
          </p>
        </div>
      </div>
    </VisualFrame>
  )
}

export function SystemLoopVisual() {
  return (
    <VisualFrame tint="bg-background ring-1 ring-border/60" label="How the three parts connect.">
      <ol className="flex flex-col gap-3">
        {PRODUCT_ORDER.map((key, i) => {
          const p = PRODUCTS[key]
          const Icon = p.icon
          const roles = ["Managers know what to do", "Staff come down after hard shifts", "Leaders see which teams need help"]
          return (
            <li key={key} className={`flex items-center gap-4 rounded-2xl ${p.tint} p-4`}>
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-background" aria-hidden="true">
                <Icon className="size-5 text-foreground" />
              </span>
              <div className="flex min-w-0 flex-col">
                <p className="font-mono text-xs font-semibold tracking-widest text-foreground/60">{p.num}</p>
                <p className="font-serif font-bold text-foreground">{p.name}</p>
                <p className="text-sm text-foreground/75">{roles[i]}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </VisualFrame>
  )
}

export function ProductShowcase({
  product,
  title,
  intro,
  visual,
  points,
}: {
  product: ProductKey
  title: string
  intro: string
  visual: React.ReactNode
  points: { title: string; body: string }[]
}) {
  const p = PRODUCTS[product]
  return (
    <section className="bg-background py-14 lg:py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-14">
        <div className="order-2 lg:order-1">{visual}</div>
        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">Inside {p.short}</p>
            <h2 className="text-balance font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>
          </div>
          <ul className="flex flex-col gap-4">
            {points.map((pt) => (
              <li key={pt.title} className="flex gap-3">
                <span className={`mt-1 flex size-6 shrink-0 items-center justify-center rounded-full ${p.tint}`} aria-hidden="true">
                  <Check className="size-3.5 text-foreground" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <p className="font-serif font-bold text-foreground">{pt.title}</p>
                  <p className="leading-relaxed text-muted-foreground">{pt.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function ProductCards({ current }: { current?: ProductKey }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {PRODUCT_ORDER.map((key) => {
        const p = PRODUCTS[key]
        const Icon = p.icon
        const isCurrent = key === current
        return (
          <li key={key}>
            <Link
              href={p.href}
              aria-current={isCurrent ? "page" : undefined}
              className={`group flex h-full flex-col gap-4 rounded-2xl p-5 transition-transform hover:-translate-y-0.5 ${p.tint} ${isCurrent ? "ring-2 ring-foreground" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-background" aria-hidden="true">
                  <Icon className="size-5 text-foreground" />
                </span>
                <span className="font-mono text-sm font-semibold tracking-widest text-foreground/60">{p.num}</span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="font-serif text-lg font-bold text-foreground">{p.name}</p>
                <p className="leading-relaxed text-foreground/75">{p.line}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1.5 font-serif text-sm font-semibold text-foreground">
                {isCurrent ? "You're here" : `About ${p.short}`}
                {isCurrent ? null : <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />}
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
