import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MicOff, ShieldCheck, Timer } from "lucide-react"

export function InlineCta({ variant }: { variant: "strategy-call" | "champions" }) {
  const champions = variant === "champions"
  return (
    <aside className="my-12 flex flex-col gap-5 rounded-3xl bg-foreground p-6 text-background sm:flex-row sm:items-center sm:justify-between md:p-8">
      <div className="flex flex-col gap-1.5">
        <p className="font-serif text-lg font-semibold leading-snug text-balance md:text-xl">
          {champions ? "Want Recess for your team?" : "See where strain is building on your team"}
        </p>
        <p className="text-sm leading-relaxed text-background/70">
          {champions
            ? "Champions help us bring Recess to their workplace."
            : "20 minutes. No pitch. We'll tell you honestly whether Recess can help."}
        </p>
      </div>
      <Link
        href={champions ? "/champions" : "/get-started"}
        className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-lilac px-5 py-3 font-serif text-sm font-semibold text-foreground transition-transform hover:scale-[1.02]"
      >
        {champions ? "Become a Champion" : "Talk to our team"}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </aside>
  )
}

const ALLY_FEATURES = [
  { icon: Timer, title: "10 minutes, on shift", body: "Fits between patients, classes or calls." },
  { icon: MicOff, title: "No talking required", body: "Nothing to explain, book or relive." },
  { icon: ShieldCheck, title: "Anonymous for staff", body: "Leaders see team trends, never individuals." },
]

export function FrontlineAllyBand() {
  return (
    <section aria-labelledby="frontline-ally" className="px-5 pb-14 sm:px-6 md:pb-20">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-foreground text-background md:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-7 p-6 sm:p-10 lg:p-14">
          <div className="flex flex-col gap-3">
            <p className="font-serif text-xs font-semibold uppercase tracking-widest text-lilac">Recess Frontline Ally</p>
            <h2 id="frontline-ally" className="font-serif text-3xl font-bold leading-tight text-balance lg:text-4xl">
              A 10-minute reset your staff can use on shift
            </h2>
            <p className="leading-relaxed text-background/75 text-pretty">
              Guided, science-backed resets that help the nervous system settle after a hard call, an incident or a long
              shift, right when it matters.
            </p>
          </div>
          <ul className="flex flex-col gap-4">
            {ALLY_FEATURES.map((feature) => (
              <li key={feature.title} className="flex items-start gap-3.5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lilac text-foreground">
                  <feature.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="font-serif font-semibold">{feature.title}</span>
                  <span className="text-sm leading-relaxed text-background/70">{feature.body}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/get-started"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-lilac px-6 py-3.5 font-serif text-sm font-semibold text-foreground transition-transform hover:scale-[1.02]"
            >
              Talk to our team
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/solutions/frontline-ally"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-background/25 px-6 py-3.5 font-serif text-sm font-semibold transition-colors hover:bg-background/10"
            >
              Explore the app
            </Link>
          </div>
        </div>
        <div className="relative flex h-80 items-end justify-center overflow-hidden bg-accent/45 sm:h-96 md:h-auto md:min-h-full">
          <Image
            src="/images/recess-app-phone.png"
            alt="The Recess Frontline Ally app showing a daily check-in and flow score"
            width={1394}
            height={1748}
            sizes="(min-width: 768px) 380px, 280px"
            className="relative w-64 translate-y-16 sm:w-72 md:absolute md:bottom-0 md:w-[min(85%,380px)] md:translate-y-12"
          />
        </div>
      </div>
    </section>
  )
}
