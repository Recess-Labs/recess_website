"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

/** Set to the hosted MP4 of the 40-second "Still wired" film; until then the captions play on their own. */
const STILL_WIRED_VIDEO_SRC = ""

const TRANSCRIPT = [
  "The shift ends.",
  "But the body doesn't know that yet.",
  "Heart still racing. Jaw still tight.",
  "Staff call it being still wired.",
  "They drive home with it. They lie awake with it.",
  "And the next shift starts on top of it.",
  "Recess gives them ten minutes to come down.",
  "Before the drive home. Before it builds.",
  "Recess. Support that works between shifts.",
]
const LINE_MS = 4400

export function StillWired() {
  const [line, setLine] = useState(0)
  const [playing, setPlaying] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (STILL_WIRED_VIDEO_SRC || !playing) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false)
      return
    }
    const id = window.setInterval(() => setLine((l) => (l + 1) % TRANSCRIPT.length), LINE_MS)
    return () => window.clearInterval(id)
  }, [playing])

  const toggle = () => {
    const v = videoRef.current
    if (v) (v.paused ? v.play() : v.pause())
    setPlaying((p) => !p)
  }

  return (
    <section aria-labelledby="still-wired-title" className="bg-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 id="still-wired-title" className="font-serif text-2xl font-bold text-primary-foreground md:text-3xl">
            Still wired
          </h2>
          <button
            type="button"
            onClick={toggle}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-foreground/10 px-4 font-serif text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/20"
          >
            {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
            {playing ? "Pause" : "Play"}
            <span className="sr-only"> the 40-second film</span>
          </button>
        </div>

        {STILL_WIRED_VIDEO_SRC ? (
          <video
            ref={videoRef}
            src={STILL_WIRED_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            className="aspect-video w-full rounded-3xl bg-primary-foreground/5 object-cover"
            aria-describedby="still-wired-transcript"
          />
        ) : (
          <div className="flex min-h-56 flex-col justify-between gap-8 rounded-3xl bg-primary-foreground/5 p-6 md:min-h-80 md:p-12" aria-hidden="true">
            <p
              key={line}
              className="max-w-3xl font-serif text-[clamp(1.5rem,6vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.02em] text-primary-foreground animate-[hero-rise_0.6s_ease-out_both]"
            >
              {TRANSCRIPT[line]}
            </p>
            <div className="flex gap-1.5">
              {TRANSCRIPT.map((_, i) => (
                <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= line ? "bg-mint" : "bg-primary-foreground/15"}`} />
              ))}
            </div>
          </div>
        )}

        <details id="still-wired-transcript" className="group text-primary-foreground">
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-serif text-base font-semibold underline decoration-lilac/60 underline-offset-[6px]">
            Read the transcript
          </summary>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-primary-foreground/85">{TRANSCRIPT.join(" ")}</p>
        </details>
      </div>
    </section>
  )
}
