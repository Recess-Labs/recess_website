import Image from "next/image"
import { CheckCircle2, Timer, TrendingUp, Lock, Smartphone, LineChart, HeartHandshake } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { splitIntro } from "@/components/industry/industry-utils"
import type { Industry } from "@/lib/industries"

const FEATURES = [
  { icon: Timer, title: "Reset on shift", text: "10 guided minutes after a hard moment.", bg: "bg-butter" },
  { icon: Smartphone, title: "Skills that stick", text: "Practised every week, not once a year.", bg: "bg-sky" },
  { icon: HeartHandshake, title: "Follow-up after incidents", text: "Routes people to your EAP when needed.", bg: "bg-mint" },
  { icon: LineChart, title: "Early warning", text: "Anonymous team trends for leaders.", bg: "bg-rose" },
]

function PhoneStage() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[19rem] items-center justify-center sm:max-w-md">
      <span className="absolute size-[78%] rounded-full border border-primary-foreground/15" aria-hidden="true" />
      <span className="absolute size-[100%] rounded-full border border-primary-foreground/10" aria-hidden="true" />
      <span className="animate-pulse-ring absolute size-[78%] rounded-full border-2 border-mint/60" aria-hidden="true" />

      <Image
        src="/images/recess-app-phone.png"
        alt="The Recess app on a phone, showing a daily check-in and a weekly view of stress"
        width={1394}
        height={1748}
        sizes="(min-width: 768px) 28rem, 18rem"
        className="animate-float-slow relative z-10 h-[86%] w-auto object-contain drop-shadow-2xl"
      />

      <div
        className="animate-float absolute left-0 top-[8%] z-20 flex items-center gap-2 rounded-2xl bg-background px-3 py-2 shadow-xl"
        aria-hidden="true"
      >
        <CheckCircle2 className="size-4 text-foreground" />
        <span className="text-xs font-semibold text-foreground">Check-in done</span>
      </div>
      <div
        className="animate-float-delayed absolute right-0 top-[42%] z-20 flex flex-col rounded-2xl bg-butter px-3 py-2 shadow-xl"
        aria-hidden="true"
      >
        <span className="flex items-center gap-1.5 text-[11px] font-medium text-foreground/70">
          <Timer className="size-3.5" />
          Reset
        </span>
        <span className="font-serif text-lg font-bold leading-none tabular-nums text-foreground">10:00</span>
      </div>
      <div
        className="animate-float-slow absolute bottom-[6%] left-[2%] z-20 flex items-center gap-2 rounded-2xl bg-rose px-3 py-2 shadow-xl"
        aria-hidden="true"
      >
        <TrendingUp className="size-4 text-foreground" />
        <span className="flex flex-col leading-tight">
          <span className="text-xs font-semibold text-foreground">Strain rising</span>
          <span className="text-[11px] text-foreground/70">Team view</span>
        </span>
      </div>
    </div>
  )
}

export function RecessSection({ industry }: { industry: Industry }) {
  const { recess } = splitIntro(industry.intro)

  return (
    <section aria-labelledby="recess-heading" className="overflow-hidden bg-foreground px-4 py-16 text-primary-foreground sm:px-6 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-center md:gap-10 lg:gap-16">
        <FadeInSection className="flex flex-col gap-5 md:order-2 md:w-1/2">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-medium text-mint sm:text-sm">
            <span className="size-1.5 rounded-full bg-mint" aria-hidden="true" />
            Meet Recess
          </p>
          <h2 id="recess-heading" className="text-balance font-serif text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            One system for every hard moment. <span className="text-mint">Not another thing on the list.</span>
          </h2>
          {recess ? (
            <p className="text-pretty text-base leading-relaxed text-primary-foreground/80 sm:text-lg">{recess}</p>
          ) : null}
        </FadeInSection>

        <FadeInSection delay={120} className="md:order-1 md:w-1/2">
          <PhoneStage />
        </FadeInSection>
      </div>

      <ul className="mx-auto mt-10 grid max-w-6xl gap-3 sm:grid-cols-2 md:mt-16 md:gap-4 lg:grid-cols-4">
        {FEATURES.map((feature, i) => (
          <li key={feature.title}>
            <FadeInSection delay={i * 90} className="h-full">
              <div className="flex h-full items-center gap-4 rounded-2xl bg-primary-foreground/[0.07] p-4 sm:flex-col sm:items-start sm:p-5">
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${feature.bg}`}>
                  <feature.icon className="size-5 text-foreground" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-serif text-base font-semibold text-primary-foreground">{feature.title}</span>
                  <span className="text-sm leading-relaxed text-primary-foreground/70">{feature.text}</span>
                </span>
              </div>
            </FadeInSection>
          </li>
        ))}
      </ul>

      <FadeInSection className="mx-auto mt-4 max-w-6xl">
        <p className="flex items-center gap-2 text-sm text-primary-foreground/70">
          <Lock className="size-4 shrink-0 text-mint" aria-hidden="true" />
          Leaders never see who used Recess or what anyone shared.
        </p>
      </FadeInSection>
    </section>
  )
}
