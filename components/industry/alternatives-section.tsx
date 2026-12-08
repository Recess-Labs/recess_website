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
      <span className={`flex size-7 items-center justify-center rounded-full ${highlight ? "bg-mint" : "bg-foreground/10"}`}>
        <Check className="size-4 text-foreground" strokeWidth={3} aria-hidden="true" />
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

function Comparison() {
  return (
    <div className="overflow-hidden rounded-3xl bg-background shadow-sm ring-1 ring-foreground/10">
      <table className="w-full table-fixed border-collapse text-left">
        <caption className="sr-only">How Recess compares with an EAP line, training and debriefs</caption>
        <colgroup>
          <col />
          <col className="w-11 sm:w-24" />
          <col className="w-11 sm:w-24" />
          <col className="w-11 sm:w-24" />
          <col className="w-14 sm:w-28" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className="p-3 sm:p-5">
              <span className="sr-only">What your support needs to do</span>
            </th>
            {COLUMNS.map((col, i) => {
              const isRecess = i === COLUMNS.length - 1
              return (
                <th
                  key={col}
                  scope="col"
                  className={`px-0.5 pb-3 pt-4 text-center align-bottom text-[11px] font-semibold leading-tight sm:px-2 sm:text-sm ${
                    isRecess ? "rounded-t-2xl bg-foreground font-serif text-mint" : "text-muted-foreground"
                  }`}
                >
                  {col}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((row, r) => (
            <tr key={row.label} className="border-t border-foreground/10">
              <th scope="row" className="py-3 pl-3 pr-2 text-[13px] font-medium leading-snug text-foreground sm:py-4 sm:pl-6 sm:text-base">
                {row.label}
              </th>
              {row.values.map((level, i) => {
                const isRecess = i === row.values.length - 1
                const isLast = r === ROWS.length - 1
                return (
                  <td
                    key={COLUMNS[i]}
                    className={`py-3 sm:py-4 ${isRecess ? `bg-foreground ${isLast ? "rounded-b-2xl" : ""}` : ""}`}
                  >
                    <span className="flex justify-center">
                      <Mark level={level} highlight={isRecess} />
                    </span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-foreground/10 px-4 py-3 text-xs text-muted-foreground sm:px-6">
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-mint" aria-hidden="true" /> Yes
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
