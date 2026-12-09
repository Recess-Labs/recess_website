import { ShieldCheck } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { DeeperLink } from "@/components/home/home-ui"

const FOUNDATIONS = [
  "EMDR and the adaptive information processing model behind it",
  "Secondary trauma and compassion fatigue research",
  "Nervous system regulation",
  "Heart rate variability and stress recovery science",
  "AI that adapts each session to how someone is doing that day",
]

export function ScienceBasis() {
  return (
    <section className="bg-lavender py-16 lg:py-28" aria-labelledby="science-title">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <FadeInSection className="flex flex-col gap-6">
          <p className="font-serif text-sm font-semibold uppercase tracking-widest text-accent-deep">The science behind it</p>
          <h2 id="science-title" className="font-serif text-[clamp(1.75rem,5vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-foreground">
            Built on established science
          </h2>
          <p className="text-lg leading-relaxed text-foreground/80">Our approach brings together:</p>
          <ul className="flex flex-col gap-3">
            {FOUNDATIONS.map((f) => (
              <li key={f} className="flex items-start gap-3 rounded-2xl bg-background px-5 py-4 text-base leading-relaxed text-foreground">
                <span className="mt-2 size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </FadeInSection>

        <FadeInSection delay={100} className="flex flex-col justify-end gap-6">
          <p className="font-serif text-2xl font-medium leading-snug text-foreground text-pretty md:text-3xl">
            Recess turns established trauma science into infrastructure that works across a whole workforce.
          </p>
          <p className="text-lg leading-relaxed text-foreground/80">
            Our Chief Psychology Officer, Matthew Swartz, and clinical advisor Dr. Ayelet Hirshfeld oversee the clinical side.
          </p>
          <div className="flex items-start gap-4 rounded-2xl bg-background p-5">
            <ShieldCheck className="mt-0.5 size-6 shrink-0 text-accent-deep" aria-hidden="true" />
            <p className="text-base leading-relaxed text-foreground">
              If a session brings something up, Recess stops and points the person straight to emergency helplines and other support.
            </p>
          </div>
          <DeeperLink href="/science">See our science</DeeperLink>
        </FadeInSection>
      </div>
    </section>
  )
}
