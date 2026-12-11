import type { HomeCopy } from "@/lib/home-content"
import { PrimaryCtas } from "@/components/home/home-ui"
import { HeroMedia } from "@/components/home/hero-media"
import { SectorMarquee } from "@/components/home/sector-marquee"
import { WaveLines } from "@/components/home/wave-lines"

export function HomeHero({ copy }: { copy: HomeCopy }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-blush">
      <WaveLines className="opacity-80" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-14 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="flex flex-col gap-6 animate-[hero-rise_0.7s_ease-out_both]">
          <p className="flex items-start gap-2.5 font-serif text-base font-semibold text-accent-deep sm:items-center">
            <span className="relative mt-2 flex size-2.5 shrink-0 sm:mt-0" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
            </span>
            Emotional infrastructure for frontline teams
          </p>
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
          <HeroMedia />
        </div>
      </div>

      <SectorMarquee sectors={copy.sectors} />
    </section>
  )
}
