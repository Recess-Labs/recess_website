import { FadeInSection } from "@/components/fade-in-section"
import { DeeperLink } from "@/components/home/home-ui"
import { SystemPillars } from "@/components/solutions/system"

export function SystemSection() {
  return (
    <section aria-labelledby="system-title" className="bg-secondary">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-28">
        <FadeInSection>
          <div className="flex max-w-3xl flex-col gap-4">
            <h2 id="system-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
              One system for frontline teams
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Three parts that work together: a plan for managers, a reset for staff, and early insight for leaders.
            </p>
          </div>
        </FadeInSection>

        <FadeInSection delay={80}>
          <SystemPillars />
        </FadeInSection>

        <DeeperLink href="/solutions/implementation">See the full Recess system</DeeperLink>
      </div>
    </section>
  )
}
