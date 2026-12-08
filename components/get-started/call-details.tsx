import { Check } from "lucide-react"

const coverage = [
  "What your team is dealing with right now: the incidents, the absences, the people you're worried about losing",
  "Where strain is most likely building, and the early signs to watch for",
  "Whether Recess is a good fit for your team, and if not, what else might help",
]

const steps = [
  "Pick a time that works for you.",
  "Tell us a little about your team (it takes two minutes).",
  "Talk to someone from our team, who will listen first.",
]

export function CallDetails() {
  return (
    <div className="flex flex-col gap-12">
      <section aria-labelledby="cover-heading" className="flex flex-col gap-5">
        <h2 id="cover-heading" className="font-serif text-2xl font-bold text-foreground">
          {"What we'll cover"}
        </h2>
        <ul className="flex flex-col gap-4">
          {coverage.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground">
                <Check className="h-3.5 w-3.5 text-primary-foreground" aria-hidden="true" />
              </span>
              <span className="leading-relaxed text-foreground">{item}</span>
            </li>
          ))}
        </ul>
        <p className="leading-relaxed text-muted-foreground">
          {"You'll leave with a clearer picture of your team, whether you work with us or not."}
        </p>
      </section>

      <section aria-labelledby="who-heading" className="flex flex-col gap-4">
        <h2 id="who-heading" className="font-serif text-2xl font-bold text-foreground">
          Who this is for
        </h2>
        <p className="leading-relaxed text-foreground">
          Anyone responsible for people who deal with trauma at work: care home managers, nurse managers, heads of
          wellbeing, HR leaders, head teachers, service directors and senior officers.
        </p>
        <div className="rounded-xl border border-border/40 bg-background p-5">
          <p className="font-serif font-semibold text-foreground">{"Not the one who signs off? Book anyway."}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {
              "Most of our conversations start with the manager who sees the problem first. We'll help you make the case to your leadership."
            }
          </p>
        </div>
      </section>

      <section aria-labelledby="next-heading" className="flex flex-col gap-5">
        <h2 id="next-heading" className="font-serif text-2xl font-bold text-foreground">
          What happens next
        </h2>
        <ol className="flex flex-col gap-4">
          {steps.map((step, i) => (
            <li key={step} className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-foreground font-serif text-sm font-bold text-foreground">
                {i + 1}
              </span>
              <span className="pt-1 leading-relaxed text-foreground">{step}</span>
            </li>
          ))}
        </ol>
        <p className="leading-relaxed text-muted-foreground">
          {"If it's a fit, we'll suggest a next step. If it isn't, we'll say so."}
        </p>
      </section>
    </div>
  )
}
