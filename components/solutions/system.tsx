import Link from "next/link"
import {
  ArrowRight,
  BarChart3,
  Check,
  FileBarChart,
  Layers,
  Megaphone,
  Repeat,
  Sparkles,
  UserRound,
  Users,
  Waves,
  X,
} from "lucide-react"
import { SystemMapIllustration } from "@/components/illustrations"
import { PRODUCTS, PRODUCT_ORDER, type ProductKey } from "@/components/solutions/product"

export function SystemDiagram() {
  return (
    <section className="bg-[#FDF0ED] pb-14 lg:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div
          role="img"
          aria-label="Diagram of the Recess System: Recess Foundation, Recess Frontline Ally and Recess Signal, connected as one integrated system."
          className="flex justify-center"
        >
          <div className="hidden w-full justify-center sm:flex">
            <SystemMapIllustration />
          </div>
          <MobileSystemMap />
        </div>
      </div>
    </section>
  )
}

const mobileMapNodes = [
  { name: "Recess Foundation\u2122", tag: "Standards + training", line: "Align leadership around trauma exposure", Icon: Layers },
  { name: "Recess Frontline Ally\u2122", tag: "Real-time stabilization", line: "Personalized relief in minutes, not sessions", Icon: Waves },
  { name: "Recess Signal\u2122", tag: "Predict + prevent", line: "AI-powered turnover risk intelligence", Icon: BarChart3 },
]

function MobileSystemMap() {
  return (
    <div aria-hidden="true" className="flex w-full flex-col items-center sm:hidden">
      <p className="text-xs font-extrabold tracking-[0.3em] text-[#29285D]">THE RECESS SYSTEM</p>
      <div className="mt-5 flex w-full flex-col items-center">
        {mobileMapNodes.map(({ name, tag, line, Icon }, i) => (
          <div key={name} className="flex w-full flex-col items-center">
            {i > 0 && <span className="h-6 border-l-2 border-dashed border-[#8D7AA0]/50" />}
            <div className="flex w-full items-center gap-4 overflow-hidden rounded-2xl border border-[#D4CCE0] bg-[#F0ECF5] p-4 shadow-[inset_0_4px_0_0_rgba(141,122,160,0.6)]">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#29285D]/[0.06] text-[#29285D]">
                <Icon className="size-6" strokeWidth={1.6} />
              </span>
              <div className="flex min-w-0 flex-col">
                <span className="text-base font-extrabold leading-snug text-[#29285D]">{name}</span>
                <span className="text-sm font-medium text-[#777698]">{tag}</span>
                <span className="mt-1 text-sm leading-snug text-[#8D7AA0]">{line}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <span className="mt-5 rounded-full bg-[#29285D]/5 px-4 py-2 text-xs font-semibold tracking-wider text-[#29285D]/60">
        Integrated Emotional Infrastructure
      </span>
    </div>
  )
}

const pillarDetail: Record<ProductKey, { who: string; does: string; points: string[] }> = {
  foundation: {
    who: "For managers",
    does: "Training and one shared plan for what happens after a hard incident.",
    points: ["Same steps, whoever is on shift", "No app rollout needed"],
  },
  ally: {
    who: "For staff",
    does: "A 10-minute reset between shifts, built around each person's body and mind.",
    points: ["30-second anonymous check-in", "Adapts every session"],
  },
  signal: {
    who: "For leaders",
    does: "Early warning on which teams are carrying too much, with a suggested next step.",
    points: ["Team results, never individuals", "See rising strain early, while there's still time to act"],
  },
}

export function SystemPillars() {
  return (
    <ol className="flex flex-col items-stretch lg:flex-row">
      {PRODUCT_ORDER.map((key, i) => {
        const p = PRODUCTS[key]
        const d = pillarDetail[key]
        const Icon = p.icon
        return (
          <li key={key} className="flex flex-col items-center lg:flex-1 lg:flex-row">
            <Link
              href={p.href}
              className="group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-background shadow-sm ring-1 ring-border/60 transition-transform hover:-translate-y-1"
            >
              <div className={`flex items-center justify-between gap-3 ${p.tint} p-5`}>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-background" aria-hidden="true">
                  <Icon className="size-6 text-foreground" />
                </span>
                <span className="font-mono text-2xl font-bold tracking-widest text-foreground/50">{p.num}</span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">{d.who}</p>
                <h3 className="font-serif text-xl font-bold text-foreground">{p.name}</h3>
                <p className="text-pretty leading-relaxed text-muted-foreground">{d.does}</p>
                <ul className="flex flex-col gap-2">
                  {d.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-foreground">
                      <span className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${p.tint}`} aria-hidden="true">
                        <Check className="size-3" />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-serif text-sm font-semibold text-foreground">
                  Explore {p.short}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
            {i < PRODUCT_ORDER.length - 1 ? (
              <span className="flow-line my-1 h-8 w-1 rounded-full lg:mx-1 lg:my-0 lg:h-1 lg:w-8 lg:shrink-0" aria-hidden="true" />
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}

const loop: { product: ProductKey; title: string; body: string }[] = [
  { product: "ally", title: "Staff come down", body: "After a hard shift, a 10-minute reset built around them." },
  { product: "signal", title: "Check-ins feed Signal", body: "Anonymous, and combined by team. Never individuals." },
  { product: "signal", title: "Signal flags a team", body: "Leaders see who is carrying too much, and what to do next." },
  { product: "foundation", title: "Managers act on the plan", body: "The same clear steps, whoever is on shift." },
]

export function FullLoopTimeline() {
  return (
    <div className="flex flex-col gap-6">
      <ol className="relative flex flex-col gap-5 lg:grid lg:grid-cols-4 lg:gap-4">
        <span
          className="flow-line-y absolute bottom-2 left-6 top-2 w-1 rounded-full lg:hidden"
          aria-hidden="true"
        />
        <span
          className="flow-line absolute left-[12.5%] right-[12.5%] top-6 hidden h-1 rounded-full lg:block"
          aria-hidden="true"
        />
        {loop.map((s, i) => {
          const p = PRODUCTS[s.product]
          const Icon = p.icon
          return (
            <li key={s.title} className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center">
              <span
                className={`relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full ${p.tint} ring-4 ring-[#F5F5FF]`}
                aria-hidden="true"
              >
                <Icon className="size-5 text-foreground" />
              </span>
              <div className="flex flex-1 flex-col gap-1 rounded-2xl bg-background p-4 shadow-sm ring-1 ring-border/60">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  Step {i + 1} &middot; {p.short}
                </p>
                <p className="font-serif text-lg font-bold text-foreground">{s.title}</p>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </li>
          )
        })}
      </ol>

      <div className="flex justify-center" aria-hidden="true">
        <span className="flow-line-y h-10 w-1 rounded-full" />
      </div>

      <div className="relative flex flex-col items-center gap-4 overflow-hidden rounded-3xl bg-foreground px-6 py-10 text-center text-background md:px-12 md:py-14">
        <span className="flex size-14 items-center justify-center rounded-full bg-butter" aria-hidden="true">
          <Sparkles className="size-7 text-foreground" />
        </span>
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-butter">The goal</p>
        <p className="text-balance font-serif text-3xl font-bold leading-tight md:text-5xl">
          Staff feel the difference, and stay.
        </p>
        <p className="max-w-xl text-pretty leading-relaxed text-background/75">
          Fewer sick days, fewer resignations, and a team that recovers shift after shift, with proof you can show your
          board.
        </p>
        <ul className="flex flex-wrap justify-center gap-2 pt-2">
          {PRODUCT_ORDER.map((key) => {
            const p = PRODUCTS[key]
            return (
              <li key={key} className={`rounded-full ${p.tint} px-3 py-1 font-serif text-xs font-semibold text-foreground`}>
                {p.short}
              </li>
            )
          })}
        </ul>
        <p className="inline-flex items-center gap-2 pt-2 text-sm text-background/70">
          <Repeat className="size-4" aria-hidden="true" />
          Then the loop starts again, every shift.
        </p>
      </div>
    </div>
  )
}

const scenarios: { label: string; has: ProductKey[]; gap: string }[] = [
  {
    label: "Foundation only",
    has: ["foundation"],
    gap: "Managers know what to do, but staff still go home wired, and you can't see which teams need the plan most.",
  },
  {
    label: "Frontline Ally + Signal only",
    has: ["ally", "signal"],
    gap: "Staff come down and you can see who's struggling, but every manager responds differently.",
  },
]

function ProductChips({ has, dark = false }: { has: ProductKey[]; dark?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {PRODUCT_ORDER.map((key) => {
        const p = PRODUCTS[key]
        const Icon = p.icon
        const on = has.includes(key)
        return (
          <li
            key={key}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
              on
                ? `${p.tint} text-foreground`
                : `border border-dashed ${dark ? "border-background/40 text-background/60" : "border-accent/60 text-muted-foreground"}`
            }`}
          >
            {on ? <Icon className="size-3.5" aria-hidden="true" /> : <X className="size-3.5" aria-hidden="true" />}
            {p.short}
            <span className="sr-only">{on ? " included" : " missing"}</span>
          </li>
        )
      })}
    </ul>
  )
}

export function TogetherVisual() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        {scenarios.map((s) => (
          <div key={s.label} className="flex flex-col gap-4 rounded-3xl bg-background p-5 ring-1 ring-border sm:p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">If you only have</p>
            <p className="font-serif text-xl font-bold text-foreground">{s.label}</p>
            <ProductChips has={s.has} />
            <div className="mt-auto flex gap-3 rounded-2xl bg-blush p-4">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-background" aria-hidden="true">
                <X className="size-3.5 text-foreground" />
              </span>
              <p className="text-pretty text-sm leading-relaxed text-foreground">{s.gap}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-4 rounded-3xl bg-foreground p-6 text-background sm:p-8 md:flex-row md:items-center md:gap-8">
        <div className="flex flex-col gap-3 md:w-2/5">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-mint">With all three</p>
          <p className="text-balance font-serif text-2xl font-bold">Nothing is left open.</p>
          <ProductChips has={PRODUCT_ORDER} dark />
        </div>
        <ul className="flex flex-1 flex-col gap-3">
          {[
            "Staff come down after every hard shift.",
            "You see which teams are carrying too much.",
            "Your managers know exactly what to do about it.",
          ].map((line) => (
            <li key={line} className="flex items-start gap-3">
              <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-mint" aria-hidden="true">
                <Check className="size-3.5 text-foreground" />
              </span>
              <span className="text-pretty leading-relaxed">{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const included = [
  { icon: Layers, tint: "bg-lilac", title: "All three parts", body: "Foundation, Frontline Ally and Signal for every member of staff you include." },
  { icon: UserRound, tint: "bg-mint", title: "A named contact", body: "One person on our team through rollout and beyond." },
  { icon: Megaphone, tint: "bg-sky", title: "A staff launch pack", body: "Ready-made wording, including exactly what to say about privacy." },
  { icon: Users, tint: "bg-butter", title: "A union briefing pack", body: "Clear answers for unions and staff representatives." },
  { icon: FileBarChart, tint: "bg-rose", title: "Board-ready reports", body: "Regular reports to share with your board, inspectors or funders." },
]

export function WhatYouGet() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {included.map(({ icon: Icon, tint, title, body }) => (
        <li key={title} className="flex gap-4 rounded-2xl bg-background p-5 ring-1 ring-border/60">
          <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${tint}`} aria-hidden="true">
            <Icon className="size-5 text-foreground" />
          </span>
          <div className="flex flex-col gap-1">
            <p className="font-serif font-bold text-foreground">{title}</p>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
