import { Fragment } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { WaveLines } from "@/components/home/wave-lines"

type Step = {
  name: string
  text: string
  measure: string
  tone?: string
  highlight?: boolean
}

const STEPS: Step[] = [
  {
    name: "The problem",
    text: "32% of the global workforce keeps public services running and carries the heaviest mental health load. In the UK, NHS staff take nearly 3x the national sick rate.",
    measure: "Almost half of frontline workers screen positive for secondary traumatic stress.",
    tone: "bg-rose",
  },
  {
    name: "Who we reach",
    text: "214M frontline workers worldwide, across healthcare, education and public safety organisations.",
    measure: "Organisations signed and staff actively using Recess.",
    tone: "bg-lilac",
  },
  {
    name: "What we do",
    text: "Spot strain against each person's own baseline after hard incidents, and help them recover before it builds up. Anonymous data gives leaders a team risk signal.",
    measure: "Every check-in feeds a live, anonymous risk score.",
    highlight: true,
  },
  {
    name: "Short term",
    text: "Faster support after hard moments, better recovery, and less strain carried into the next shift.",
    measure: "Time to intervention, recovery rate, carryover between shifts.",
    tone: "bg-sky",
  },
  {
    name: "Long term",
    text: "Long-term absence, attrition and turnover for frontline workforces closer to the national average. Better quality of care for all.",
    measure: "Long-term absence, attrition, voluntary turnover, quality of care.",
    tone: "bg-mint",
  },
]

export function ChangeSteps() {
  return (
    <section className="bg-blush py-16 lg:py-28" aria-labelledby="change-title">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
        <FadeInSection className="flex max-w-3xl flex-col gap-5">
          <p className="font-serif text-sm font-semibold uppercase tracking-widest text-accent-deep">Our theory of change</p>
          <h2 id="change-title" className="font-serif text-[clamp(1.75rem,5vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-foreground text-balance">
            214 million people hold up frontline services. We measure what it costs them.
          </h2>
          <p className="text-lg leading-relaxed text-foreground/80 text-pretty">
            {"Frontline strain isn't burnout. It's trauma, and no one measures it until the person is gone. Recess tracks it at every step, from first check-in to fewer sick days."}
          </p>
        </FadeInSection>

        <FadeInSection delay={100}>
          <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-2" aria-label="Recess theory of change">
            {STEPS.map((s, i) => (
              <Fragment key={s.name}>
                {i > 0 && (
                  <li aria-hidden="true" className="flex items-center justify-center text-accent">
                    <ArrowDown className="size-5 lg:hidden" />
                    <ArrowRight className="hidden size-5 lg:block" />
                  </li>
                )}
                {s.highlight ? (
                  <li className="relative flex flex-1 flex-col gap-3 overflow-hidden rounded-3xl bg-accent p-5 shadow-[0_0_0_6px_var(--lilac)] md:p-6">
                    <WaveLines color="var(--primary-foreground)" />
                    <span className="relative font-serif text-xl font-bold text-primary-foreground">{s.name}</span>
                    <span className="relative text-base leading-relaxed text-primary-foreground">{s.text}</span>
                    <span className="relative mt-auto flex flex-col gap-1 border-t border-primary-foreground/30 pt-3">
                      <span className="font-serif text-xs font-semibold uppercase tracking-widest text-primary-foreground/80">We measure</span>
                      <span className="text-sm leading-relaxed text-primary-foreground">{s.measure}</span>
                    </span>
                  </li>
                ) : (
                  <li className="flex flex-1 flex-col gap-3 rounded-3xl bg-background p-5 md:p-6">
                    <span className="flex items-center gap-2">
                      <span className={`size-3 shrink-0 rounded-full ${s.tone}`} aria-hidden="true" />
                      <span className="font-serif text-xl font-bold text-foreground">{s.name}</span>
                    </span>
                    <span className="text-base leading-relaxed text-foreground">{s.text}</span>
                    <span className="mt-auto flex flex-col gap-1 border-t border-border pt-3">
                      <span className="font-serif text-xs font-semibold uppercase tracking-widest text-accent-deep">
                        {i === 0 ? "The evidence" : "We measure"}
                      </span>
                      <span className="text-sm leading-relaxed text-foreground/80">{s.measure}</span>
                    </span>
                  </li>
                )}
              </Fragment>
            ))}
          </ol>
        </FadeInSection>
      </div>
    </section>
  )
}
