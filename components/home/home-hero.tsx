import Link from "next/link"
import type { HomeCopy } from "@/lib/home-content"
import { PrimaryCtas } from "@/components/home/home-ui"
import { CheckinDemo } from "@/components/home/checkin-demo"

export function HomeHero({ copy }: { copy: HomeCopy }) {
  return (
    <section aria-labelledby="hero-title" className="bg-lavender">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-14 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="flex flex-col gap-6 animate-[hero-rise_0.7s_ease-out_both]">
          <p className="font-serif text-base font-semibold text-accent">Emotional infrastructure for frontline teams</p>
          <h1
            id="hero-title"
            className="font-serif text-[clamp(2rem,9.5vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.03em] text-foreground"
          >
            Your staff carry other people&apos;s worst days home.{" "}
            <span className="text-accent">Recess helps them put it down.</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-foreground text-pretty md:text-xl">{copy.heroSubline}</p>
          <PrimaryCtas />
          <p className="text-sm leading-relaxed text-muted-foreground">
            Free, anonymous and takes 3 minutes. Or book a 20-minute call, no pitch.
          </p>
        </div>

        <div className="animate-[hero-rise_0.9s_ease-out_0.15s_both]">
          <CheckinDemo />
        </div>
      </div>

      <nav aria-label="Sectors we support" className="bg-foreground">
        <ul className="mx-auto flex max-w-7xl snap-x gap-x-6 gap-y-2 overflow-x-auto px-4 py-4 sm:px-6 lg:flex-wrap lg:justify-between">
          {copy.sectors.map((s) => (
            <li key={s.slug} className="shrink-0 snap-start">
              <Link
                href={`/industries/${s.slug}`}
                className="inline-flex min-h-11 items-center font-serif text-sm font-medium text-primary-foreground/85 transition-colors hover:text-mint"
              >
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}
