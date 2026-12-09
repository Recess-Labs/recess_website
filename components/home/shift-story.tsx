import { FadeInSection } from "@/components/fade-in-section"
import { DeeperLink } from "@/components/home/home-ui"
import { CheckinScreen, DriveScreen, SessionScreen, SignalScreen } from "@/components/home/product-screens"
import type { StoryBeat } from "@/lib/home-content"

const SCREENS = { checkin: CheckinScreen, session: SessionScreen, drive: DriveScreen, signal: SignalScreen }

export function ShiftStory({ story }: { story: StoryBeat[] }) {
  return (
    <section aria-labelledby="story-title" className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-16 sm:px-6 lg:py-28">
        <FadeInSection>
          <div className="flex max-w-3xl flex-col gap-4">
            <h2 id="story-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground text-balance">
              What Recess looks like on a real shift
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              One hard call, one evening, and what her manager sees the following week.
            </p>
          </div>
        </FadeInSection>

        <ol className="relative flex flex-col gap-6 md:gap-8">
          <span className="flow-line-y absolute bottom-6 left-[1.125rem] top-6 w-1 rounded-full md:left-[1.375rem]" aria-hidden="true" />
          {story.map((beat) => {
            const Screen = beat.screen === "none" ? null : SCREENS[beat.screen]
            const isManager = beat.screen === "signal"
            return (
              <li key={beat.time} className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 md:grid-cols-[3rem_minmax(0,1fr)] md:gap-6">
                <span
                  className={`relative z-10 mt-6 flex size-10 items-center justify-center rounded-full ring-8 ring-background md:size-12 ${
                    isManager ? "bg-foreground" : "bg-accent"
                  }`}
                  aria-hidden="true"
                >
                  <span className="size-3 rounded-full bg-primary-foreground" />
                </span>
                <FadeInSection delay={60}>
                  <div
                    className={`flex flex-col gap-6 rounded-[2rem] p-5 sm:p-8 md:flex-row md:items-center md:gap-8 ${
                      isManager ? "bg-foreground" : "bg-secondary"
                    }`}
                  >
                    <div className="flex flex-1 flex-col gap-3">
                      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                        <time
                          className={`rounded-full px-3 py-1 font-serif text-sm font-bold tabular-nums ${
                            isManager ? "bg-lilac text-foreground" : "bg-background text-accent"
                          }`}
                        >
                          {beat.time}
                        </time>
                        {isManager && <p className="text-sm font-semibold text-lilac">What her manager sees</p>}
                      </div>
                      <h3 className={`font-serif text-xl font-bold leading-snug text-balance md:text-2xl ${isManager ? "text-primary-foreground" : "text-foreground"}`}>
                        {beat.title}
                      </h3>
                      <p className={`text-base leading-relaxed ${isManager ? "text-primary-foreground/85" : "text-foreground"}`}>{beat.text}</p>
                    </div>
                    {Screen && (
                      <div className="w-full max-w-xs shrink-0 md:w-64 lg:w-72">
                        <Screen />
                      </div>
                    )}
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
