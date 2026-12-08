import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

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
            : "Free 30-minute strategy call. No commitment."}
        </p>
      </div>
      <Link
        href={champions ? "/champions" : "/get-started"}
        className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-lilac px-5 py-3 font-serif text-sm font-semibold text-foreground transition-transform hover:scale-[1.02]"
      >
        {champions ? "Become a Champion" : "Book a free strategy call"}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </aside>
  )
}

const SIDEBAR_POINTS = ["No talking required", "Anonymous team trends for leaders"]

export function SidebarCta() {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl bg-foreground text-background">
      <div className="flex flex-col gap-4 p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-lilac">Recess Frontline Ally</p>
        <p className="font-serif text-xl font-semibold leading-snug text-balance">
          A 10-minute reset staff use on shift
        </p>
        <ul className="flex flex-col gap-2.5 text-sm">
          {SIDEBAR_POINTS.map((point) => (
            <li key={point} className="flex items-center gap-2.5 text-background/85">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-lilac text-foreground">
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              </span>
              {point}
            </li>
          ))}
        </ul>
        <Link
          href="/get-started"
          className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-lilac px-4 py-3 font-serif text-sm font-semibold text-foreground transition-transform hover:scale-[1.02]"
        >
          Book a strategy call
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="relative h-44 bg-accent/30">
        <Image
          src="/images/recess-app-phone.png"
          alt="The Recess app showing a daily check-in"
          width={240}
          height={300}
          sizes="240px"
          className="absolute left-1/2 top-6 w-52 -translate-x-1/2"
        />
      </div>
    </div>
  )
}
