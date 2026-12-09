"use client"

import { useEffect, useState } from "react"
import { Lock, Pause, Play, RotateCcw } from "lucide-react"

const FEELINGS = [
  { id: "settled", label: "Settled", tone: "bg-mint", session: "Wind down", minutes: 5 },
  { id: "tense", label: "A bit tense", tone: "bg-sky", session: "Loosen the day", minutes: 8 },
  { id: "wired", label: "Still wired", tone: "bg-butter", session: "Come down after a hard shift", minutes: 10 },
  { id: "heavy", label: "Heavy", tone: "bg-lilac", session: "Set it down", minutes: 10 },
  { id: "overwhelmed", label: "Overwhelmed", tone: "bg-rose", session: "Ground yourself first", minutes: 10 },
] as const

type Feeling = (typeof FEELINGS)[number]
type Step = "checkin" | "suggest" | "session"

export function CheckinDemo() {
  const [step, setStep] = useState<Step>("checkin")
  const [feeling, setFeeling] = useState<Feeling | null>(null)
  const [left, setLeft] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (step !== "session" || paused) return
    const id = window.setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000)
    return () => window.clearInterval(id)
  }, [step, paused])

  const reset = () => {
    setStep("checkin")
    setFeeling(null)
    setPaused(false)
  }

  const mm = String(Math.floor(left / 60)).padStart(2, "0")
  const ss = String(left % 60).padStart(2, "0")

  return (
    <figure className="mx-auto flex w-full max-w-sm flex-col items-center gap-4">
      <div
        data-ui
        className="w-full max-w-[19rem] rounded-[2.75rem] bg-foreground p-2.5 shadow-[0_30px_60px_-20px_rgba(41,40,93,0.45)]"
      >
        <div className="flex min-h-[30rem] flex-col overflow-hidden rounded-[2.25rem] bg-background">
          <div className="flex items-center justify-between px-6 pb-2 pt-4 text-xs font-semibold text-foreground">
            <span>7:30</span>
            <span className="h-5 w-20 rounded-full bg-foreground" aria-hidden="true" />
            <span className="flex items-center gap-1">
              <Lock className="size-3" aria-hidden="true" />
              Anonymous
            </span>
          </div>

          <div className="flex flex-1 flex-col px-5 pb-5 pt-3" aria-live="polite">
            {step === "checkin" && (
              <div key="checkin" className="flex flex-1 flex-col gap-4 animate-[hero-rise_0.4s_ease-out_both]">
                <div>
                  <p className="text-sm text-muted-foreground">End of shift check-in</p>
                  <p className="mt-1 font-serif text-xl font-bold leading-snug text-foreground">How are you doing right now?</p>
                </div>
                <ul className="flex flex-col gap-2">
                  {FEELINGS.map((f) => (
                    <li key={f.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setFeeling(f)
                          setStep("suggest")
                        }}
                        className="flex min-h-12 w-full items-center gap-3 rounded-2xl bg-secondary px-4 text-left font-serif text-base font-medium text-foreground transition-all hover:bg-lavender active:scale-[0.98]"
                      >
                        <span className={`size-4 shrink-0 rounded-full ${f.tone}`} aria-hidden="true" />
                        {f.label}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto text-center text-xs text-muted-foreground">30 seconds. Your manager never sees your answer.</p>
              </div>
            )}

            {step === "suggest" && feeling && (
              <div key="suggest" className="flex flex-1 flex-col gap-4 animate-[hero-rise_0.4s_ease-out_both]">
                <p className="text-sm text-muted-foreground">
                  You said: <span className="font-semibold text-foreground">{feeling.label}</span>
                </p>
                <div className={`flex flex-col gap-2 rounded-3xl p-5 ${feeling.tone}`}>
                  <p className="text-sm font-medium text-foreground">Suggested for you</p>
                  <p className="font-serif text-2xl font-bold leading-tight text-foreground">{feeling.session}</p>
                  <p className="text-sm leading-relaxed text-foreground">
                    {feeling.minutes} minutes of guided eye movements, sounds and taps to help your body settle.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setLeft(feeling.minutes * 60)
                    setStep("session")
                  }}
                  className="mt-auto flex h-12 items-center justify-center gap-2 rounded-full bg-foreground font-serif font-semibold text-primary-foreground transition-transform active:scale-[0.98]"
                >
                  <Play className="size-4" aria-hidden="true" />
                  Start {feeling.minutes}-minute session
                </button>
                <button type="button" onClick={reset} className="min-h-11 text-sm font-medium text-muted-foreground underline underline-offset-4">
                  Change my answer
                </button>
              </div>
            )}

            {step === "session" && feeling && (
              <div key="session" className="flex flex-1 flex-col gap-5 animate-[hero-rise_0.4s_ease-out_both]">
                <div>
                  <p className="text-sm text-muted-foreground">Follow the dot with your eyes</p>
                  <p className="mt-1 font-serif text-lg font-bold text-foreground">{feeling.session}</p>
                </div>
                <div className="relative flex h-28 items-center rounded-3xl bg-foreground px-4" aria-hidden="true">
                  <span
                    className="absolute left-4 size-6 rounded-full bg-mint"
                    style={{
                      animation: "track-dot 2.4s ease-in-out infinite alternate",
                      animationPlayState: paused ? "paused" : "running",
                    }}
                  />
                </div>
                <p className="text-center font-serif text-4xl font-bold tabular-nums text-foreground" aria-label={`${mm} minutes ${ss} seconds left`}>
                  {mm}:{ss}
                </p>
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? "Resume session" : "Pause session"}
                    className="flex size-12 items-center justify-center rounded-full bg-secondary text-foreground transition-transform active:scale-95"
                  >
                    {paused ? <Play className="size-5" aria-hidden="true" /> : <Pause className="size-5" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    onClick={reset}
                    aria-label="Restart the demo"
                    className="flex size-12 items-center justify-center rounded-full bg-secondary text-foreground transition-transform active:scale-95"
                  >
                    <RotateCcw className="size-5" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-auto rounded-2xl bg-blush px-4 py-3 text-center text-xs leading-relaxed text-foreground">
                  If this brings something up, stop and we&apos;ll take you straight to support.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <figcaption className="text-center text-sm leading-relaxed text-muted-foreground">
        Try it: this is the check-in your staff see after a shift.
      </figcaption>
    </figure>
  )
}
