import { FadeInSection } from "@/components/fade-in-section"

const GOALS = [
  {
    goal: "8",
    title: "Decent work",
    text: "Safe and secure working environments for all workers (target 8.8), including protection from the mental toll of the job.",
    tone: "bg-rose",
  },
  {
    goal: "3",
    title: "Good health and wellbeing",
    text: "Keeping health workers in their jobs (target 3.c), with offline and low-bandwidth versions for places with the fewest staff.",
    tone: "bg-mint",
  },
  {
    goal: "4",
    title: "Quality education",
    text: "Keeping teachers in the classroom.",
    tone: "bg-sky",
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
            <li key={g.goal}>
              <FadeInSection delay={i * 80} className="flex h-full flex-col gap-4 rounded-3xl border border-border p-6 md:p-8">
                <span className="flex items-center gap-3">
                  <span
                    className={`flex size-12 items-center justify-center rounded-full font-serif text-xl font-bold text-foreground ${g.tone}`}
                    aria-hidden="true"
                  >
                    {g.goal}
                  </span>
                  <span className="font-serif text-sm font-semibold uppercase tracking-widest text-muted-foreground">Goal {g.goal}</span>
                </span>
                <h3 className="font-serif text-xl font-bold text-foreground">{g.title}</h3>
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
