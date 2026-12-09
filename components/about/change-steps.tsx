import { Fragment } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { WaveLines } from "@/components/home/wave-lines"

const STEPS = [
  { name: "The problem", text: "Staff absorb crisis every day, with no way to release it at work.", tone: "bg-rose" },
  { name: "What we do", text: "Train managers, give staff a 10-minute reset between shifts, and show leaders anonymous team trends.", highlight: true },
  { name: "For staff", text: "They come down after hard moments and go home with something left.", tone: "bg-sky" },
  { name: "For organisations", text: "Strain is spotted earlier, before it becomes absence or a resignation.", tone: "bg-butter" },
  { name: "Long term", text: "Steadier workforces, safer care and stronger public services.", tone: "bg-mint" },
]

export function ChangeSteps() {
  return (
    <section className="bg-blush py-16 lg:py-28" aria-labelledby="change-title">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
        <FadeInSection className="flex max-w-3xl flex-col gap-5">
          <p className="font-serif text-sm font-semibold uppercase tracking-widest text-accent-deep">How we create change</p>
          <h2 id="change-title" className="font-serif text-[clamp(1.75rem,5vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-foreground text-balance">
            {"Trauma exposure isn't a personal weakness. It's part of the job."}
          </h2>
          <p className="text-lg leading-relaxed text-foreground/80 text-pretty">
            If frontline staff can put down what they carry during the shift, and leaders can see where strain is building, then fewer people burn out,
            go off sick or leave, and the services we all depend on stay steady.
          </p>
        </FadeInSection>

        <FadeInSection delay={100}>
          <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-2" aria-label="How Recess creates change">
            {STEPS.map((s, i) => (
              <Fragment key={s.name}>
                {i > 0 && (
                  <li aria-hidden="true" className="flex items-center justify-center text-accent">
                    <ArrowDown className="size-5 lg:hidden" />
                    <ArrowRight className="hidden size-5 lg:block" />
                  </li>
                )}
                {s.highlight ? (
                  <li className="relative flex flex-1 flex-col gap-2 overflow-hidden rounded-3xl bg-accent p-5 shadow-[0_0_0_6px_var(--lilac)] md:p-6">
                    <WaveLines color="var(--primary-foreground)" />
                    <span className="relative font-serif text-xl font-bold text-primary-foreground">{s.name}</span>
                    <span className="relative text-base leading-relaxed text-primary-foreground">{s.text}</span>
                  </li>
                ) : (
                  <li className="flex flex-1 flex-col gap-2 rounded-3xl bg-background p-5 md:p-6">
                    <span className="flex items-center gap-2">
                      <span className={`size-3 rounded-full ${s.tone}`} aria-hidden="true" />
                      <span className="font-serif text-xl font-bold text-foreground">{s.name}</span>
                    </span>
                    <span className="text-base leading-relaxed text-foreground">{s.text}</span>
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
