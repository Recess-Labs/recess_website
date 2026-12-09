import { FadeInSection } from "@/components/fade-in-section"
import { DeeperLink, SourceLink } from "@/components/home/home-ui"
import type { HomeCopy } from "@/lib/home-content"

const ROWS = [
  { label: "When it helps", values: ["When someone decides to call", "When someone remembers", "Once or twice a year"], recess: "Between shifts, after the hard moment" },
  { label: "Built for trauma at work", values: ["No", "No", "Partly"], recess: "Yes" },
  { label: "What leaders see", values: ["A usage count, months later", "Little or nothing", "Who attended"], recess: "Which teams are struggling, early enough to act" },
]

export function GapTable({ copy }: { copy: HomeCopy }) {
  const cols = [copy.eapHeader, "Wellbeing apps", "Training"]
  return (
    <section aria-labelledby="gap-title" className="bg-blush">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-28">
        <FadeInSection>
          <h2 id="gap-title" className="max-w-4xl font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground text-balance">
            You already have support. It just doesn&apos;t reach the end of the shift.
          </h2>
        </FadeInSection>

        <FadeInSection delay={80}>
          <div className="flex flex-col gap-3 md:hidden">
            {ROWS.map((r) => (
              <div key={r.label} className="flex flex-col gap-4 rounded-3xl bg-background p-5">
                <h3 className="font-serif text-lg font-bold text-foreground">{r.label}</h3>
                <div className="rounded-2xl bg-foreground p-4 [&_p]:text-primary-foreground">
                  <p className="text-sm font-semibold text-foreground">Recess</p>
                  <p className="mt-1 font-serif text-lg font-semibold leading-snug text-foreground">{r.recess}</p>
                </div>
                <dl className="flex flex-col gap-3">
                  {cols.map((c, i) => (
                    <div key={c}>
                      <dt className="text-sm text-muted-foreground">{c}</dt>
                      <dd className="text-base text-foreground">{r.values[i]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-3xl bg-background md:block">
            <table className="w-full table-fixed text-left">
              <caption className="sr-only">How Recess compares with the support you already have</caption>
              <thead>
                <tr>
                  <td className="w-[18%] p-6" />
                  {cols.map((c) => (
                    <th key={c} scope="col" className="p-6 align-bottom font-serif text-base font-semibold text-muted-foreground">
                      {c}
                    </th>
                  ))}
                  <th scope="col" className="bg-foreground p-6 align-bottom font-serif text-xl font-bold text-primary-foreground">
                    Recess
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, ri) => (
                  <tr key={r.label} className={ri % 2 === 0 ? "bg-blush/50" : ""}>
                    <th scope="row" className="p-6 align-top font-serif text-base font-bold text-foreground">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className="p-6 align-top text-base leading-relaxed text-foreground">
                        {v}
                      </td>
                    ))}
                    <td className="bg-foreground p-6 align-top font-serif text-lg font-semibold leading-snug text-primary-foreground">{r.recess}</td>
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
