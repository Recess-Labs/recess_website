import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { ADVISORS, LEADERSHIP, type Person } from "@/lib/about-content"

function LinkedIn({ person }: { person: Person }) {
  if (!person.linkedin) return null
  return (
    <a
      href={person.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1 font-serif text-sm font-semibold text-accent-deep underline underline-offset-4"
    >
      LinkedIn
      <ArrowUpRight className="size-4" aria-hidden="true" />
      <span className="sr-only"> profile for {person.name} (opens in a new tab)</span>
    </a>
  )
}

export function TeamSection() {
  return (
    <section className="bg-background py-16 lg:py-28" aria-labelledby="team-title">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
        <FadeInSection className="flex max-w-3xl flex-col gap-4">
          <p className="font-serif text-sm font-semibold uppercase tracking-widest text-accent-deep">Our team</p>
          <h2 id="team-title" className="font-serif text-[clamp(1.75rem,5vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-foreground">
            {"Built by people who've carried it"}
          </h2>
        </FadeInSection>

        <ul className="grid gap-8 md:grid-cols-3">
          {LEADERSHIP.map((p, i) => (
            <li key={p.name}>
              <FadeInSection delay={i * 80} className="flex flex-col gap-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-lavender">
                  <Image src={p.image} alt={p.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-serif text-xl font-bold text-foreground">{p.name}</h3>
                  <p className="font-serif text-sm font-semibold uppercase tracking-widest text-accent-deep">{p.role}</p>
                </div>
                <p className="text-base leading-relaxed text-foreground/80">{p.bio}</p>
                <LinkedIn person={p} />
              </FadeInSection>
            </li>
          ))}
        </ul>

        <FadeInSection className="flex flex-col gap-6 rounded-3xl bg-lavender p-6 md:p-10">
          <h3 className="font-serif text-xl font-bold text-foreground md:text-2xl">Advisors</h3>
          <ul className="grid gap-6 md:grid-cols-3">
            {ADVISORS.map((p) => (
              <li key={p.name} className="flex items-start gap-4">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-full">
                  <Image src={p.image} alt={p.name} fill sizes="64px" className="object-cover" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-serif text-xs font-semibold uppercase tracking-widest text-accent-deep">{p.role}</p>
                  <p className="font-serif text-base font-bold text-foreground">{p.name}</p>
                  <p className="text-sm leading-relaxed text-foreground/80">{p.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </FadeInSection>
      </div>
    </section>
  )
}
