import { FadeInSection } from "@/components/fade-in-section"

const GOALS = [
  {
    target: "8.8",
    goal: "SDG 8: Decent work and economic growth",
    text: "Safe and secure working environments for all workers, including protection from the mental toll of the job.",
  },
  {
    target: "3.c",
    goal: "SDG 3: Good health and wellbeing",
    text: "Keeping health workers in their jobs, with offline and low-bandwidth versions for places with the fewest staff.",
  },
  {
    target: "4.c",
    goal: "SDG 4: Quality education",
    text: "Increasing the supply of qualified teachers by keeping them in the classroom.",
  },
]

export function ImpactGoals() {
  return (
    <section className="bg-background py-16 lg:py-28" aria-labelledby="impact-title">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
        <FadeInSection className="flex max-w-3xl flex-col gap-5">
          <p className="font-serif text-sm font-semibold uppercase tracking-widest text-accent-deep">Our impact</p>
          <h2 id="impact-title" className="font-serif text-[clamp(1.75rem,5vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-foreground">
            Part of a global goal
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            Recess contributes to the United Nations Sustainable Development Goals, the targets every UN member country has agreed to reach by 2030.
          </p>
        </FadeInSection>

        <ul className="grid gap-4 md:grid-cols-3">
          {GOALS.map((g, i) => (
            <li key={g.target}>
              <FadeInSection delay={i * 80} className="flex h-full flex-col gap-3 rounded-3xl border border-border p-6 md:p-8">
                <h3 className="font-serif text-2xl font-bold tracking-tight text-foreground lg:text-3xl">
                  <span className="whitespace-nowrap">SDG Target {g.target}</span>
                </h3>
                <p className="font-serif text-sm font-semibold uppercase tracking-widest text-muted-foreground">{g.goal}</p>
                <p className="text-base leading-relaxed text-foreground/80">{g.text}</p>
              </FadeInSection>
            </li>
          ))}
        </ul>

        <FadeInSection delay={200}>
          <div className="flex flex-col gap-2 rounded-3xl bg-foreground p-6 md:flex-row md:items-center md:justify-between md:gap-8 md:p-8">
            <p className="font-serif text-xl font-semibold text-primary-foreground md:text-2xl">{"We'll publish what we measure every year."}</p>
            <p className="max-w-md text-base leading-relaxed text-primary-foreground/75">
              Starting with how many frontline workers we reach against our 1 million goal.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
