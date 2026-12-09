import Link from "next/link"
import { ArrowDown, ArrowRight, Check, X } from "lucide-react"
import { PRODUCTS, type ProductKey } from "@/components/solutions/product"

type StartStep = { product: ProductKey; title: string; body: string; when: string }

function Connector() {
  return (
    <div
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center py-1 pl-8 lg:py-0 lg:pl-0"
    >
      <span className="flow-line block h-10 w-1 rounded-full lg:h-1 lg:w-10" />
    </div>
  )
}

export function StartPath({ steps }: { steps: StartStep[] }) {
  return (
    <ol className="flex flex-col lg:flex-row lg:items-stretch">
      {steps.map((s, i) => {
        const p = PRODUCTS[s.product]
        const Icon = p.icon
        return (
          <li key={s.product} className="contents">
            {i > 0 ? <Connector /> : null}
            <div className="flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-background shadow-sm transition-shadow hover:shadow-md lg:flex-1">
              <div className={`flex items-center gap-4 ${p.tint} px-5 py-5 sm:px-6`}>
                <span
                  className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-background shadow-sm"
                  aria-hidden="true"
                >
                  <Icon className="size-6 text-foreground" />
                </span>
                <div className="flex min-w-0 flex-col">
                  <p className="font-serif text-2xl font-bold leading-none text-foreground">Step {i + 1}</p>
                  <p className="mt-1.5 font-serif text-sm font-semibold text-foreground/80">
                    <span className="font-mono text-xs tracking-widest text-foreground/60">{p.num}</span> {p.name}
                  </p>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-3 px-5 py-5 sm:px-6">
                <h3 className="text-balance font-serif text-lg font-bold text-foreground">{s.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{s.body}</p>
                <p className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-foreground">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {s.when}
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export function BeforeAfter({
  without,
  withAlly,
}: {
  without: string[]
  withAlly: string[]
}) {
  return (
    <div className="flex flex-col gap-3 md:grid md:grid-cols-[1fr_1.3fr] md:items-center md:gap-6">
      <div className="flex flex-col gap-4 rounded-3xl border border-border/60 bg-secondary/60 p-5 sm:p-6">
        <p className="font-serif text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Without a way to come down
        </p>
        <ul className="flex flex-col gap-3">
          {without.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-background ring-1 ring-border"
                aria-hidden="true"
              >
                <X className="size-3.5 text-muted-foreground" />
              </span>
              <span className="leading-relaxed text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center md:hidden" aria-hidden="true">
        <span className="flex size-10 items-center justify-center rounded-full bg-foreground">
          <ArrowDown className="size-5 text-background" />
        </span>
      </div>

      <div className="relative flex flex-col gap-5 rounded-3xl bg-mint p-6 shadow-xl ring-2 ring-foreground sm:p-8">
        <span className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 font-serif text-xs font-bold text-background sm:left-8">
          With Recess Frontline Ally{"\u2122"}
        </span>
        <p className="pt-2 text-balance font-serif text-2xl font-bold leading-tight text-foreground md:text-3xl">
          Every shift ends with a way to come down.
        </p>
        <ul className="flex flex-col gap-3.5">
          {withAlly.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground"
                aria-hidden="true"
              >
                <Check className="size-4 text-background" />
              </span>
              <span className="font-serif text-lg font-semibold leading-snug text-foreground">{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-3 border-t border-foreground/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-foreground/80">10 minutes. Between shifts. No talking needed.</p>
          <Link
            href="/get-started"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-6 font-serif text-sm font-semibold text-background transition-colors hover:bg-foreground/90"
          >
            Bring it to my team
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  )
}
