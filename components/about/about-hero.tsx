import Image from "next/image"
import { WaveLines } from "@/components/home/wave-lines"
import { FadeInSection } from "@/components/fade-in-section"
import { WHAT_IS_RECESS } from "@/lib/about-content"

export function AboutHero() {
  return (
    <>
      <section className="relative overflow-hidden bg-foreground py-20 lg:py-32" aria-labelledby="about-title">
        <WaveLines color="var(--lilac)" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16">
          <FadeInSection className="flex flex-1 flex-col gap-8">
            <p className="font-serif text-sm font-semibold uppercase tracking-widest text-lilac">About Recess</p>
            <h1
              id="about-title"
              className="font-serif text-[clamp(2.25rem,7vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.025em] text-primary-foreground text-balance"
            >
              Support for the people who carry everyone else through crisis.
            </h1>
            <div className="flex max-w-xl flex-col gap-3 border-l-2 border-lilac pl-5">
              <p className="font-serif text-sm font-semibold uppercase tracking-widest text-lilac">Our mission</p>
              <p className="text-lg leading-relaxed text-primary-foreground/85 md:text-xl text-pretty">
                To support <strong className="font-semibold text-primary-foreground">1 million frontline workers by 2030</strong>, by reducing the toll
                trauma exposure takes on the job.
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={120} className="lg:w-[420px] lg:shrink-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:aspect-square">
              <Image
                src="/images/frontline-workers.jpg"
                alt="A team of nurses in navy scrubs gathered around a table in a break room"
                fill
                priority
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover"
              />
            </div>
          </FadeInSection>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-24" aria-labelledby="what-is-recess">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[280px_1fr] lg:gap-16">
          <FadeInSection>
            <h2 id="what-is-recess" className="font-serif text-[clamp(1.75rem,5vw,2.5rem)] font-bold leading-tight text-foreground">
              What is Recess?
            </h2>
          </FadeInSection>
          <FadeInSection delay={80} className="flex max-w-3xl flex-col gap-6">
            <p className="font-serif text-xl font-medium leading-snug text-foreground md:text-2xl text-pretty">{WHAT_IS_RECESS}</p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Recess is a neuroscience-informed technology company focused on stabilizing trauma-exposed workforces.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              We work with healthcare systems, schools, and public safety agencies to address the biological impact of repeated trauma exposure, before
              it becomes turnover, extended leave, incident risk, and operational instability.
            </p>
          </FadeInSection>
        </div>
      </section>
    </>
  )
}
