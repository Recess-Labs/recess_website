"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Sector } from "@/lib/home-content"

const SPEED_PX_PER_SEC = 40
const RESUME_AFTER_MS = 2500

/** Drifts on its own, and the visitor can still swipe, drag-scroll or tab through it. */
export function SectorMarquee({ sectors }: { sectors: Sector[] }) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = trackRef.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let held = false
    let resumeTimer = 0
    let last = performance.now()
    let carry = 0
    let raf = 0

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now
      if (!held) {
        carry += (SPEED_PX_PER_SEC * dt) / 1000
        const step = Math.floor(carry)
        if (step > 0) {
          carry -= step
          el.scrollLeft += step
        }
      }
      const half = el.scrollWidth / 2
      if (el.scrollLeft >= half) el.scrollLeft -= half
      raf = requestAnimationFrame(tick)
    }

    const hold = () => {
      held = true
      window.clearTimeout(resumeTimer)
    }
    const release = () => {
      window.clearTimeout(resumeTimer)
      resumeTimer = window.setTimeout(() => {
        held = false
      }, RESUME_AFTER_MS)
    }

    const holdEvents = ["pointerenter", "pointerdown", "touchstart", "focusin", "wheel"] as const
    const releaseEvents = ["pointerleave", "pointerup", "touchend", "focusout"] as const
    holdEvents.forEach((e) => el.addEventListener(e, hold, { passive: true }))
    releaseEvents.forEach((e) => el.addEventListener(e, release, { passive: true }))
    el.addEventListener("wheel", release, { passive: true })

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(resumeTimer)
      holdEvents.forEach((e) => el.removeEventListener(e, hold))
      releaseEvents.forEach((e) => el.removeEventListener(e, release))
      el.removeEventListener("wheel", release)
    }
  }, [])

  const item = (s: Sector, copy: number) => (
    <li key={`${copy}-${s.slug}`} className="shrink-0" aria-hidden={copy === 1 || undefined}>
      <Link
        href={`/industries/${s.slug}`}
        tabIndex={copy === 1 ? -1 : undefined}
        className="group inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-5 font-serif text-base font-semibold text-foreground ring-1 ring-inset ring-foreground/20 transition-colors hover:bg-foreground hover:text-primary-foreground hover:ring-foreground md:text-lg"
      >
        {s.name}
        <ArrowRight className="size-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
      </Link>
    </li>
  )

  return (
    <nav aria-label="Sectors we support" className="relative border-t border-foreground/10">
      <div
        ref={trackRef}
        className="overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      >
        <ul className="flex w-max gap-3 px-4">
          {sectors.map((s) => item(s, 0))}
          {sectors.map((s) => item(s, 1))}
        </ul>
      </div>
    </nav>
  )
}
