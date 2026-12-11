import { Check, Minus, X } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { DeeperLink, SourceLink } from "@/components/home/home-ui"
import { WaveLines } from "@/components/home/wave-lines"
import type { HomeCopy } from "@/lib/home-content"

type Mark = "yes" | "no" | "partly"
type Cell = string | Mark

const ROWS: { label: string; values: [Cell, Cell, Cell]; recess: string }[] = [
  {
    label: "When it helps",
    values: ["When someone decides to call", "When a trained colleague is free", "Once or twice a year"],
    recess: "Right after the hard moments, when they happen",
  },
  {
    label: "What it does",
    values: ["Talking, by appointment", "Talking, if someone asks", "Teaches skills in a classroom"],
    recess: "A guided reset that calms the body, adapted to how they feel",
  },
  { label: "Built for trauma at work", values: ["no", "partly", "partly"], recess: "Yes, built for frontline trauma" },
  {
    label: "What leaders see",
    values: ["A usage count, months later", "Little, it's informal", "Who attended"],
    recess: "Which teams are struggling, early enough to act, and whether staff are recovering after hard incidents",
  },
]

const MARK = {
  yes: { Icon: Check, label: "Yes", tone: "bg-mint" },
  no: { Icon: X, label: "No", tone: "bg-secondary" },
  partly: { Icon: Minus, label: "Partly", tone: "bg-butter" },
} as const

function CellValue({ v }: { v: Cell }) {
  if (v === "yes" || v === "no" || v === "partly") {
    const { Icon, label, tone } = MARK[v]
    return (
      <span className="inline-flex items-center gap-2 font-medium text-foreground">
        <span className={`flex size-6 shrink-0 items-center justify-center rounded-full ${tone}`} aria-hidden="true">
          <Icon className="size-3.5" />
        </span>
        {label}
      </span>
    )
  }
  return <span className="text-foreground">{v}</span>
}

export function GapTable({ copy }: { copy: HomeCopy }) {
  const cols = [
    {
      name: copy.eapHeader,
      what: copy.spelling === "us" ? "Employee assistance program" : "Employee assistance programme",
    },
    { name: "Peer support", what: "Trained colleagues and debriefs" },
    { name: "Resilience or trauma training", what: "Workshops and courses" },
  ]
  return (
    <section aria-labelledby="gap-title" className="bg-secondary">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-28">
        <FadeInSection>
          <h2 id="gap-title" className="max-w-4xl font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground text-balance">
            You already have support. It just doesn&apos;t reach the end of the shift.
          </h2>
        </FadeInSection>

        <FadeInSection delay={80}>
          <div className="flex flex-col gap-3 lg:hidden">
            {ROWS.map((r) => (
              <div key={r.label} className="flex flex-col gap-4 rounded-3xl bg-background p-4 sm:p-6">
                <h3 className="px-1 font-serif text-lg font-bold text-foreground">{r.label}</h3>
                <div className="relative flex items-start gap-3 overflow-hidden rounded-2xl bg-accent p-4">
                  <WaveLines color="var(--primary-foreground)" />
                  <span className="relative mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-accent" aria-hidden="true">
                    <Check className="size-3.5" />
                  </span>
                  <p className="relative flex flex-col">
                    <span className="text-sm font-semibold text-primary-foreground/85">Recess</span>
                    <span className="font-serif text-lg font-semibold leading-snug text-primary-foreground">{r.recess}</span>
                  </p>
                </div>
                <dl className="grid gap-3 px-1 sm:grid-cols-3">
                  {cols.map((c, i) => (
                    <div key={c.name} className="flex flex-col gap-1 border-t border-border pt-3 sm:border-l sm:border-t-0 sm:pl-3 sm:pt-0 sm:first:border-l-0 sm:first:pl-0">
                      <dt className="text-sm font-semibold text-muted-foreground">{c.name}</dt>
                      <dd className="text-base leading-snug">
                        <CellValue v={r.values[i]} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="relative hidden py-4 lg:block">
            <div className="absolute inset-y-4 left-0 right-0 rounded-3xl bg-background" aria-hidden="true" />
            <div className="absolute inset-y-0 right-0 w-[28%] overflow-hidden rounded-3xl bg-accent shadow-[0_24px_48px_-24px_rgba(41,40,93,0.5)]" aria-hidden="true">
              <WaveLines color="var(--primary-foreground)" />
            </div>
            <table className="relative w-full table-fixed text-left">
              <caption className="sr-only">How Recess compares with the support you already have</caption>
              <colgroup>
                <col className="w-[18%]" />
                <col className="w-[18%]" />
                <col className="w-[18%]" />
                <col className="w-[18%]" />
                <col className="w-[28%]" />
              </colgroup>
              <thead>
                <tr>
                  <td className="p-6" />
                  {cols.map((c) => (
                    <th key={c.name} scope="col" className="p-6 align-bottom">
                      <span className="block font-serif text-lg font-bold text-foreground">{c.name}</span>
                      <span className="block text-sm font-normal text-muted-foreground">{c.what}</span>
                    </th>
                  ))}
                  <th scope="col" className="px-8 pb-6 pt-8 align-bottom">
                    <span className="block font-serif text-2xl font-bold text-primary-foreground">Recess</span>
                    <span className="block text-sm font-normal text-primary-foreground/85">Support between shifts</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className="border-t border-border p-6 align-top font-serif text-base font-bold text-foreground">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className="border-t border-border p-6 align-top text-base leading-relaxed">
                        <CellValue v={v} />
                      </td>
                    ))}
                    <td className="border-t border-primary-foreground/25 px-8 py-6 align-top">
                      <span className="flex items-start gap-3">
                        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-accent" aria-hidden="true">
                          <Check className="size-3.5" />
                        </span>
                        <span className="font-serif text-lg font-semibold leading-snug text-primary-foreground">{r.recess}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeInSection>

        <FadeInSection delay={140}>
          <div className="flex flex-col gap-4">
            <p className="max-w-3xl font-serif text-xl font-medium leading-snug text-foreground text-pretty md:text-2xl">
              Recess doesn&apos;t replace any of these. It covers the gap between the hard moment and the sick note.
            </p>
            {copy.eapNote && (
              <p className="text-sm text-muted-foreground">
                {copy.eapNote.text} Source: <SourceLink id={copy.eapNote.source} />
              </p>
            )}
            <DeeperLink href="/solutions">See how Recess works</DeeperLink>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
