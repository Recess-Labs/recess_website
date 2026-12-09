import { FadeInSection } from "@/components/fade-in-section"
import { DeeperLink, SourceLink } from "@/components/home/home-ui"
import type { Figure } from "@/lib/home-content"

export function CostSection({ figures }: { figures: Figure[] }) {
  return (
    <section aria-labelledby="cost-title" className="bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-28">
        <FadeInSection>
          <h2 id="cost-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
            It&apos;s already costing you
          </h2>
        </FadeInSection>

        <ul className="grid gap-3 md:grid-cols-3">
          {figures.map((f, i) => (
            <li key={f.value + f.text}>
              <FadeInSection delay={i * 90} className="h-full">
                <div className={`@container flex h-full min-w-0 flex-col gap-4 rounded-3xl p-6 lg:p-8 ${i === 0 ? "bg-foreground text-primary-foreground" : "bg-secondary text-foreground"}`}>
                  <p className="min-w-0 font-serif">
                    {f.prefix && <span className="block text-lg font-semibold">{f.prefix}</span>}
                    <span className="block whitespace-nowrap text-[clamp(2rem,19cqi,4.5rem)] font-bold leading-none tracking-[-0.03em] tabular-nums">{f.value}</span>
                  </p>
                  <p className="text-base leading-relaxed lg:text-lg">{f.text}</p>
                  <p className={`mt-auto text-sm ${i === 0 ? "text-primary-foreground/75" : "text-muted-foreground"}`}>
                    Source: <SourceLink id={f.source} />
                  </p>
                </div>
              </FadeInSection>
            </li>
          ))}
        </ul>

        <DeeperLink href="/industries">See the figures for your sector</DeeperLink>
      </div>
    </section>
  )
}
