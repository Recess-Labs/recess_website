import { FadeInSection } from "@/components/fade-in-section"
import { DeeperLink } from "@/components/home/home-ui"
import { CheckinScreen, DriveScreen, SessionScreen, SignalScreen } from "@/components/home/product-screens"
import type { StoryBeat } from "@/lib/home-content"

const SCREENS = { checkin: CheckinScreen, session: SessionScreen, drive: DriveScreen, signal: SignalScreen }

export function ShiftStory({ story }: { story: StoryBeat[] }) {
  return (
    <section aria-labelledby="story-title" className="bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 sm:px-6 lg:py-28">
        <FadeInSection>
          <h2 id="story-title" className="max-w-3xl font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground text-balance">
            What Recess looks like on a real shift
          </h2>
        </FadeInSection>

        <ol className="flex flex-col gap-4">
          {story.map((beat, i) => {
            const Screen = beat.screen === "none" ? null : SCREENS[beat.screen]
            const isManager = beat.screen === "signal"
            return (
              <li key={beat.time}>
                <FadeInSection delay={60}>
                  <div
                    className={`grid gap-6 rounded-[2rem] p-6 md:grid-cols-[9rem_1fr_20rem] md:items-center md:gap-10 md:p-10 ${
                      isManager ? "bg-foreground" : i === 0 ? "bg-blush" : "bg-secondary"
                    }`}
                  >
                    <p className={`font-serif text-3xl font-bold tabular-nums tracking-tight md:text-4xl ${isManager ? "text-mint" : "text-accent"}`}>
                      <time>{beat.time}</time>
                    </p>
                    <div className="flex flex-col gap-2">
                      <h3 className={`font-serif text-xl font-bold leading-snug text-balance md:text-2xl ${isManager ? "text-primary-foreground" : "text-foreground"}`}>
                        {beat.title}
                      </h3>
                      <p className={`text-base leading-relaxed md:text-lg ${isManager ? "text-primary-foreground/85" : "text-foreground"}`}>{beat.text}</p>
                    </div>
                    {Screen ? <Screen /> : <div className="hidden md:block" aria-hidden="true" />}
                  </div>
                </FadeInSection>
              </li>
            )
          })}
        </ol>

        <DeeperLink href="/solutions">See how Recess works</DeeperLink>
      </div>
    </section>
  )
}
