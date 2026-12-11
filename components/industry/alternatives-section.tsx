import { Check, Minus, X, AlertTriangle } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import type { Industry } from "@/lib/industries"

type Level = "yes" | "some" | "no"

const COLUMNS = ["EAP line", "Training", "Debriefs", "Recess"] as const

const ROWS: { label: string; values: [Level, Level, Level, Level] }[] = [
  { label: "Reaches people during the shift", values: ["no", "no", "some", "yes"] },
  { label: "After every hard moment, not just major ones", values: ["no", "no", "some", "yes"] },
  { label: "Skills practised every week, not once a year", values: ["no", "some", "no", "yes"] },
  { label: "Shows leaders where strain is building", values: ["no", "no", "no", "yes"] },
  { label: "Routes people to deeper help", values: ["yes", "no", "some", "yes"] },
]

const LEVEL_TEXT: Record<Level, string> = { yes: "Yes", some: "Sometimes", no: "No" }

function Mark({ level, highlight }: { level: Level; highlight: boolean }) {
  if (level === "yes") {
    return (
      <span className={`flex size-7 items-center justify-center rounded-full ${highlight ? "bg-background shadow-sm" : "bg-foreground/10"}`}>
        <Check className={`size-4 ${highlight ? "text-accent" : "text-foreground"}`} strokeWidth={3} aria-hidden="true" />
        <span className="sr-only">{LEVEL_TEXT[level]}</span>
      </span>
    )
  }
  if (level === "some") {
    return (
      <span className="flex size-7 items-center justify-center rounded-full bg-butter/70">
        <Minus className="size-4 text-foreground" strokeWidth={3} aria-hidden="true" />
        <span className="sr-only">{LEVEL_TEXT[level]}</span>
      </span>
    )
  }
  return (
    <span className="flex size-7 items-center justify-center">
      <X className="size-4 text-foreground/30" strokeWidth={2.5} aria-hidden="true" />
      <span className="sr-only">{LEVEL_TEXT[level]}</span>
    </span>
  )
}

const GRID = "grid grid-cols-[repeat(3,minmax(0,1fr))_5rem] sm:grid-cols-[minmax(0,1fr)_5.5rem_5.5rem_5.5rem_7rem]"

const MARK_PLACEMENT = [
  "col-start-1 row-start-2 sm:col-start-2 sm:row-start-1",
  "col-start-2 row-start-2 sm:col-start-3 sm:row-start-1",
  "col-start-3 row-start-2 sm:col-start-4 sm:row-start-1",
] as const

function Comparison() {
  const alternatives = COLUMNS.slice(0, -1)

  return (
    <div
      role="table"
      aria-label="How Recess compares with an EAP line, training and debriefs"
      className="overflow-hidden rounded-3xl bg-background shadow-sm ring-1 ring-foreground/10"
    >
      <div role="rowgroup">
        <div role="row" className={GRID}>
          <div role="columnheader" className="hidden sm:block">
            <span className="sr-only">What your support needs to do</span>
          </div>
          {alternatives.map((col) => (
            <div
              key={col}
              role="columnheader"
              className="flex items-end justify-center px-1 pb-3 pt-5 text-center text-xs font-semibold leading-tight text-muted-foreground sm:text-sm"
            >
              {col}
            </div>
          ))}
          <div
            role="columnheader"
            className="flex items-end justify-center rounded-t-2xl bg-accent px-1 pb-3 pt-5 font-serif text-sm font-bold text-accent-foreground sm:text-base"
          >
            Recess
          </div>
        </div>
      </div>

      <div role="rowgroup">
        {ROWS.map((row, r) => {
          const isLast = r === ROWS.length - 1
          const recessLevel = row.values[row.values.length - 1]
          return (
            <div key={row.label} role="row" className={GRID}>
              <div
                role="rowheader"
                className="col-span-3 col-start-1 row-start-1 border-t border-foreground/10 px-4 pb-2 pt-4 text-sm font-medium leading-snug text-foreground text-pretty sm:col-span-1 sm:flex sm:items-center sm:py-4 sm:pl-6 sm:pr-3 sm:text-base"
              >
                {row.label}
              </div>
              {row.values.slice(0, -1).map((level, i) => (
                <div
                  key={COLUMNS[i]}
                  role="cell"
                  className={`flex items-center justify-center pb-4 sm:border-t sm:border-foreground/10 sm:py-4 ${MARK_PLACEMENT[i]}`}
                >
                  <Mark level={level} highlight={false} />
                </div>
              ))}
              <div
                role="cell"
                className={`col-start-4 row-span-2 row-start-1 flex items-center justify-center border-t border-accent-foreground/20 bg-accent sm:col-start-5 sm:row-span-1 ${
                  isLast ? "rounded-b-2xl" : ""
                }`}
              >
                <Mark level={recessLevel} highlight />
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-foreground/10 px-4 py-3 text-xs text-muted-foreground sm:px-6">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-accent" aria-hidden="true" /> Yes
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-butter" aria-hidden="true" /> Sometimes
        </span>
        <span className="flex items-center gap-1.5">
          <X className="size-3 text-foreground/40" aria-hidden="true" /> No
        </span>
      </div>
    </div>
  )
}

export function AlternativesSection({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="gap-heading" className="bg-background px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        <FadeInSection className="flex flex-col gap-5 lg:sticky lg:top-28 lg:w-5/12">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">The gap</p>
          <h2 id="gap-heading" className="text-balance font-serif text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            {industry.gapHeading}
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Your EAP, training and debriefs each cover one piece. Recess joins them into one system that works every shift.
          </p>
          <div className="flex items-start gap-3 rounded-2xl bg-rose p-4">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-foreground" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-foreground">
              <strong className="font-semibold">Every week without it,</strong> the gap between a hard moment and real support is where people decide to leave.
            </p>
          </div>
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 text-sm font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 [&::-webkit-details-marker]:hidden">
              Why this happens in {industry.shortName.toLowerCase()}
            </summary>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{industry.gap}</p>
          </details>
        </FadeInSection>

        <FadeInSection delay={120} className="lg:w-7/12">
          <Comparison />
        </FadeInSection>
      </div>
    </section>
  )
}
