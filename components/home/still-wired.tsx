"use client"

import { Fragment, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Heart, Pause, Play } from "lucide-react"
import { WaveLines } from "@/components/home/wave-lines"
import { HOME_MEDIA } from "@/lib/home-media"

type Scene = { text: string; moment: string; bpm: number; calm?: boolean; holdMs?: number }

const EMPHASIS = "trauma exposure"

const SCENES: Scene[] = [
  { text: "The shift ends.", moment: "7:00pm · Shift ends", bpm: 108 },
  { text: "But the body doesn't know that yet.", moment: "7:04pm · Car park", bpm: 106 },
  { text: "Heart still racing. Jaw still tight.", moment: "7:10pm · Car park", bpm: 112 },
  { text: "Staff call it being still wired.", moment: "7:15pm · Wired", bpm: 104 },
  { text: "They drive home with it. They lie awake with it.", moment: "2:40am · Awake", bpm: 96 },
  { text: "The industry calls it burnout.", moment: "Not just burnout", bpm: 98 },
  { text: "But it's more. It's the effects of trauma exposure.", moment: "What it really is", bpm: 102 },
  { text: "And the next shift starts on top of it.", moment: "7:00am · Next shift", bpm: 101 },
  { text: "Recess gives them ten minutes to come down.", moment: "With Recess", bpm: 86, calm: true, holdMs: 5500 },
  { text: "Before the drive home. Before it builds.", moment: "7:12pm · Calmer", bpm: 72, calm: true, holdMs: 4500 },
  { text: "Recess. Support that works between shifts.", moment: "7:14pm · Settled", bpm: 66, calm: true, holdMs: 6000 },
]
const LINE_MS = 2600

function Emphasised({ text, className }: { text: string; className: string }) {
  const parts = text.split(EMPHASIS)
  if (parts.length === 1) return <>{text}</>
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && <span className={className}>{EMPHASIS}</span>}
        </Fragment>
      ))}
    </>
  )
}

function pulsePath(amp: number, beats = 12, step = 100) {
  let d = "M0 50"
  for (let i = 0; i < beats; i++) {
    const x = i * step
    d += ` L${x + 30} 50 L${x + 36} ${50 - amp * 0.15} L${x + 42} 50 L${x + 50} ${50 - amp} L${x + 56} ${50 + amp * 0.45} L${x + 62} 50 L${x + 76} ${50 - amp * 0.2} L${x + 86} 50 L${x + step} 50`
  }
  return d
}

function PulseLine({ calm }: { calm: boolean }) {
  const path = pulsePath(calm ? 12 : 40)
  return (
    <div className="relative h-16 w-full overflow-hidden md:h-20" aria-hidden="true">
      <svg
        viewBox="0 0 2400 100"
        preserveAspectRatio="none"
        className="absolute inset-y-0 left-0 h-full w-[200%] motion-safe:animate-[pulse-scroll_linear_infinite]"
        style={{ animationDuration: calm ? "16s" : "3.2s" }}
      >
        <path d={path} fill="none" stroke={calm ? "var(--lilac)" : "var(--rose)"} strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        <path d={path} transform="translate(1200 0)" fill="none" stroke={calm ? "var(--lilac)" : "var(--rose)"} strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </svg>
      <span className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-foreground to-transparent" />
      <span className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-foreground to-transparent" />
    </div>
  )
}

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
          <span className="sr-only">Play the film Still wired</span>
        </button>
      )}
    </div>
  )
}

function CaptionReel() {
  const [line, setLine] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [inView, setInView] = useState(false)
  const reelRef = useRef<HTMLDivElement>(null)
  const scene = SCENES[line]
  const calm = Boolean(scene.calm)

  const goTo = (i: number) => {
    setLine(Math.max(0, Math.min(SCENES.length - 1, i)))
    setPlaying(false)
  }

  useEffect(() => {
    const el = reelRef.current
    if (!el) return
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion) setPlaying(false)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLine(0)
          if (!reducedMotion) setPlaying(true)
        }
        setInView(entry.isIntersecting)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !inView) return
    const id = window.setTimeout(() => setLine((l) => (l + 1) % SCENES.length), SCENES[line].holdMs ?? LINE_MS)
    return () => window.clearTimeout(id)
  }, [playing, inView, line])

  return (
    <div ref={reelRef} className="relative flex min-h-80 flex-col gap-6 overflow-hidden rounded-3xl bg-foreground p-5 md:min-h-[28rem] md:p-10">
      <div className={`transition-opacity duration-1000 ${calm ? "opacity-100" : "opacity-0"}`}>
        <WaveLines color="var(--lilac)" />
      </div>

      <div className="relative flex items-center justify-between gap-3">
        <span key={scene.moment} className="truncate rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-semibold text-primary-foreground/85 animate-[hero-rise_0.5s_ease-out_both] md:text-sm">
          {scene.moment}
        </span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-primary-foreground/10 px-4 font-serif text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/20"
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
          {playing ? "Pause" : "Play"}
        </button>
      </div>

      <p
        key={line}
        aria-hidden="true"
        className="relative flex flex-1 items-center max-w-3xl font-serif text-[clamp(1.5rem,6vw,3.25rem)] font-bold leading-[1.15] tracking-[-0.02em] text-primary-foreground text-balance animate-[hero-rise_0.6s_ease-out_both]"
      >
        <span>
          <Emphasised text={scene.text} className="rounded-lg bg-lilac px-2 text-foreground [box-decoration-break:clone]" />
        </span>
      </p>

      <div className="relative flex flex-col gap-3" aria-hidden="true">
        <div className="flex items-end justify-between gap-4">
          <div className="flex items-center gap-2 text-primary-foreground">
            <Heart className={`size-4 ${calm ? "text-lilac" : "text-rose motion-safe:animate-pulse"}`} aria-hidden="true" />
            <span className="font-serif text-2xl font-bold tabular-nums">{scene.bpm}</span>
            <span className="text-xs text-primary-foreground/70">bpm</span>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${calm ? "bg-lilac text-foreground" : "bg-rose text-foreground"}`}>
            {calm ? "Coming down" : "Still on alert"}
          </span>
        </div>
        <PulseLine calm={calm} />
      </div>

      <div className="relative flex items-center gap-2">
        <button
          type="button"
          onClick={() => goTo(line - 1)}
          disabled={line === 0}
          aria-label="Previous scene"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-primary-foreground/20 disabled:opacity-30"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <div className="flex flex-1 gap-1">
          {SCENES.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Scene ${i + 1} of ${SCENES.length}: ${s.text}`}
              aria-current={i === line ? "step" : undefined}
              className="group flex h-11 flex-1 items-center"
            >
              <span className={`h-1 w-full rounded-full transition-colors duration-500 group-hover:bg-lilac/70 ${i <= line ? "bg-lilac" : "bg-primary-foreground/15"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(line + 1)}
          disabled={line === SCENES.length - 1}
          aria-label="Next scene"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-foreground transition-colors hover:bg-primary-foreground/85 disabled:opacity-30"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export function StillWired() {
  return (
    <section aria-labelledby="still-wired-title" className="bg-blush">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 lg:py-20">
        <h2 id="still-wired-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
          Still wired
        </h2>

        {HOME_MEDIA.stillWiredVideo ? <FilmPlayer /> : <CaptionReel />}

        <details id="still-wired-transcript" className="text-foreground">
          <summary className="inline-flex min-h-11 cursor-pointer items-center font-serif text-base font-semibold underline decoration-accent/60 underline-offset-[6px]">
            Read the transcript
          </summary>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground">
            {SCENES.map((s, i) => (
              <Fragment key={i}>
                <Emphasised text={s.text} className="rounded bg-lilac px-1 font-semibold" />{" "}
              </Fragment>
            ))}
          </p>
        </details>
      </div>
    </section>
  )
}
