import { Activity, EyeOff, Lock } from "lucide-react"
import { CheckinDemo } from "@/components/home/checkin-demo"
import { HOME_MEDIA } from "@/lib/home-media"

/** Device shell shared by the hero video and the timeline still, so the app always appears in the same phone. */
export function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`@container w-full rounded-[2.75rem] bg-foreground p-2.5 shadow-[0_30px_60px_-20px_rgba(41,40,93,0.45)] ${className}`}>
      <div className="flex flex-col overflow-hidden rounded-[2.25rem] bg-background">
        <div className="flex items-center justify-between gap-2 px-5 pb-2 pt-3.5 text-[0.7rem] font-semibold text-foreground">
          <span className="whitespace-nowrap @[14rem]:hidden">Check-in</span>
          <span className="hidden whitespace-nowrap @[14rem]:inline">End of shift check-in</span>
          <span className="hidden h-4 w-14 shrink-0 rounded-full bg-foreground @[18rem]:block" aria-hidden="true" />
          <span className="flex shrink-0 items-center gap-1">
            <Lock className="size-3" aria-hidden="true" />
            Anonymous
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}

const CALLOUTS = [
  { icon: Activity, title: "Reads her state", text: "Heart rate, HRV and breathing" },
  { icon: EyeOff, title: "Fully anonymous", text: "Her manager never sees this" },
]

/** Real app footage in a phone, with two callouts that explain what the visitor is watching. */
export function HeroMedia() {
  if (!HOME_MEDIA.heroVideo) return <CheckinDemo />

  return (
    <figure className="mx-auto flex w-full max-w-sm flex-col items-center gap-5">
      <div className="relative w-full max-w-[17.5rem] animate-[hero-rise_0.7s_ease-out_both] sm:max-w-[19rem]">
        <PhoneFrame>
          <video
            src={HOME_MEDIA.heroVideo}
            poster={HOME_MEDIA.heroPoster || undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={HOME_MEDIA.heroCaption}
            className="aspect-[9/16] w-full bg-blush object-cover"
          />
        </PhoneFrame>

        <ul className="hidden lg:block" aria-hidden="true">
          {CALLOUTS.map((c, i) => (
            <li
              key={c.title}
              className={`absolute flex w-52 items-center gap-3 rounded-2xl bg-background/95 p-3 shadow-[0_16px_32px_-16px_rgba(41,40,93,0.4)] ring-1 ring-foreground/5 backdrop-blur animate-[hero-rise_0.6s_ease-out_both] ${
                i === 0 ? "-left-40 top-1/3 [animation-delay:500ms]" : "-right-12 bottom-16 [animation-delay:750ms]"
              }`}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-lilac text-foreground">
                <c.icon className="size-4" />
              </span>
              <span className="flex flex-col">
                <span className="font-serif text-sm font-bold text-foreground">{c.title}</span>
                <span className="text-xs leading-snug text-muted-foreground">{c.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="flex flex-wrap justify-center gap-2 lg:hidden">
        {CALLOUTS.map((c) => (
          <li key={c.title} className="flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-foreground ring-1 ring-foreground/10">
            <c.icon className="size-3.5" aria-hidden="true" />
            {c.text}
          </li>
        ))}
      </ul>
      <figcaption className="sr-only">{HOME_MEDIA.heroCaption}</figcaption>
    </figure>
  )
}
