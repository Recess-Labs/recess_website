"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { WaveLines } from "@/components/home/wave-lines"
import { HOME_MEDIA } from "@/lib/home-media"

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

function FilmPlayer() {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  return (
    <div className="relative overflow-hidden rounded-3xl bg-foreground">
      <video
        ref={ref}
        src={HOME_MEDIA.stillWiredVideo}
        poster={HOME_MEDIA.stillWiredPoster || undefined}
        controls={started}
        playsInline
        preload="metadata"
        onPlay={() => setStarted(true)}
        aria-describedby="still-wired-transcript"
        className="aspect-video w-full object-cover"
      >
        {HOME_MEDIA.stillWiredCaptions && <track kind="captions" src={HOME_MEDIA.stillWiredCaptions} srcLang="en" label="English" default />}
      </video>
      {!started && (
        <button
          type="button"
          onClick={() => ref.current?.play()}
          className="group absolute inset-0 flex items-center justify-center bg-foreground/30"
        >
          <span className="flex size-20 items-center justify-center rounded-full bg-primary-foreground text-foreground shadow-lg transition-transform group-hover:scale-105">
            <Play className="ml-1 size-8" aria-hidden="true" />
          </span>
          <span className="sr-only">Play the 40-second film Still wired</span>
        </button>
      )}
    </div>
  )
}

function CaptionReel() {
  const [line, setLine] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false)
      return
    }
    const id = window.setInterval(() => setLine((l) => (l + 1) % TRANSCRIPT.length), LINE_MS)
    return () => window.clearInterval(id)
  }, [playing])

  return (
    <div className="relative flex min-h-64 flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-foreground p-6 md:min-h-96 md:p-12">
      <WaveLines color="var(--lilac)" />
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        className="relative inline-flex min-h-11 items-center gap-2 self-end rounded-full bg-primary-foreground/10 px-4 font-serif text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/20"
      >
        {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        {playing ? "Pause" : "Play"}
      </button>
      <p
        key={line}
        aria-hidden="true"
        className="relative max-w-3xl font-serif text-[clamp(1.5rem,6vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.02em] text-primary-foreground animate-[hero-rise_0.6s_ease-out_both]"
      >
        {TRANSCRIPT[line]}
      </p>
      <div className="relative flex gap-1.5" aria-hidden="true">
        {TRANSCRIPT.map((_, i) => (
          <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= line ? "bg-lilac" : "bg-primary-foreground/15"}`} />
        ))}
      </div>
    </div>
  )
}

export function StillWired() {
  return (
    <section aria-labelledby="still-wired-title" className="bg-blush">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 lg:py-20">
        <div className="flex flex-col gap-2">
          <p className="font-serif text-base font-semibold text-accent">A 40-second film</p>
          <h2 id="still-wired-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
            Still wired
          </h2>
        </div>

        {HOME_MEDIA.stillWiredVideo ? <FilmPlayer /> : <CaptionReel />}

        <details id="still-wired-transcript" className="text-foreground">
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-serif text-base font-semibold underline decoration-accent/60 underline-offset-[6px]">
            Read the transcript
          </summary>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground">{TRANSCRIPT.join(" ")}</p>
        </details>
      </div>
    </section>
  )
}
