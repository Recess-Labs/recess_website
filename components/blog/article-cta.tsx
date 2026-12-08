import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ShieldCheck } from "lucide-react"

export function InlineCta({ variant }: { variant: "strategy-call" | "champions" }) {
  const champions = variant === "champions"
  return (
    <aside className="my-10 flex flex-col gap-4 rounded-3xl bg-foreground p-6 text-background sm:flex-row sm:items-center sm:justify-between md:p-8">
      <div className="flex flex-col gap-1">
        <p className="font-serif text-lg font-semibold leading-snug md:text-xl">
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
        className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-mint px-5 py-3 font-serif text-sm font-semibold text-foreground transition-transform hover:scale-[1.02]"
      >
        {champions ? "Become a Champion" : "Book a free strategy call"}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </aside>
  )
}

export function SidebarCta() {
  return (
    <div className="flex flex-col gap-4 overflow-hidden rounded-3xl bg-sky p-5">
      <div className="relative mx-auto aspect-square w-40">
        <Image src="/images/recess-app-phone.png" alt="" fill sizes="160px" className="object-contain" />
      </div>
      <p className="font-serif text-lg font-semibold leading-snug text-foreground">
        A 10-minute reset staff use on shift
      </p>
      <ul className="flex flex-col gap-2 text-sm text-foreground/80">
        <li className="flex gap-2">
          <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          No talking required
        </li>
        <li className="flex gap-2">
          <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Anonymous team trends for leaders
        </li>
      </ul>
      <Link
        href="/get-started"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-3 font-serif text-sm font-semibold text-background"
      >
        Book a strategy call
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  )
}
