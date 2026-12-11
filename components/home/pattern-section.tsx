"use client"

import { useMemo, useState } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { WaveLines } from "@/components/home/wave-lines"

const W = 960
const H = 300
const PAD = { top: 44, right: 20, bottom: 34, left: 20 }
const THRESHOLD = 70
const EVENTS = [{ t: 12 }, { t: 34 }, { t: 58 }, { t: 80 }]

const x = (t: number) => PAD.left + (t / 100) * (W - PAD.left - PAD.right)
const y = (v: number) => H - PAD.bottom - (v / 100) * (H - PAD.top - PAD.bottom)

function loadAt(t: number, withRecess: boolean) {
  let v = 12
  for (const e of EVENTS) {
    if (t < e.t) continue
    const dt = t - e.t
    const spike = 26 * Math.exp(-dt / (withRecess ? 2.2 : 9))
    const residue = withRecess ? 0 : 15 * (1 - Math.exp(-dt / 3))
    v += spike + residue
  }
  return Math.min(v, 98)
}

function buildPath(withRecess: boolean) {
  let d = ""
  for (let t = 0; t <= 100; t += 0.5) d += `${t === 0 ? "M" : "L"}${x(t).toFixed(1)},${y(loadAt(t, withRecess)).toFixed(1)} `
  return d
}

const STEPS = [
  { name: "Exposure", text: "Crisis, grief, violence and other people's distress, as part of the job.", tone: "bg-sky" },
  { name: "Overload", text: "The body stays on alert long after the shift ends. Staff call it being \u201cstill wired\u201d.", tone: "bg-butter" },
  { name: "Instability", text: "Sick days, mistakes, short tempers and resignations.", tone: "bg-rose" },
]

export function PatternSection({ events, threshold }: { events: [string, string, string, string]; threshold: string }) {
  const [withRecess, setWithRecess] = useState(false)
  const paths = useMemo(() => ({ without: buildPath(false), with: buildPath(true) }), [])

  const step = (s: (typeof STEPS)[number], dim = false) => (
    <li className={`flex flex-1 flex-col gap-2 rounded-3xl bg-background p-5 transition-opacity duration-500 md:p-6 ${dim ? "opacity-40" : ""}`}>
      <span className="flex items-center gap-2">
        <span className={`size-3 rounded-full ${s.tone}`} aria-hidden="true" />
        <span className="font-serif text-xl font-bold text-foreground">{s.name}</span>
      </span>
      <span className="text-base leading-relaxed text-foreground">{s.text}</span>
    </li>
  )

  const arrow = (
    <li aria-hidden="true" className="flex items-center justify-center text-accent">
      <ArrowDown className="size-5 md:hidden" />
      <ArrowRight className="hidden size-5 md:block" />
    </li>
  )

  return (
    <section className="bg-blush py-16 lg:py-28" aria-labelledby="pattern-title">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6">
        <FadeInSection>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 id="pattern-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
              The pattern we address
            </h2>
            <div role="group" aria-label="Compare the week" className="grid w-full shrink-0 grid-cols-2 rounded-full bg-background p-1 shadow-sm sm:w-auto">
              {[
                { v: false, label: "Without Recess" },
                { v: true, label: "With Recess" },
              ].map((o) => (
                <button
                  key={o.label}
                  type="button"
                  aria-pressed={withRecess === o.v}
                  onClick={() => setWithRecess(o.v)}
                  className={`min-h-11 whitespace-nowrap rounded-full px-3 font-serif text-sm font-semibold transition-all sm:px-6 ${
                    withRecess === o.v ? (o.v ? "bg-accent text-primary-foreground" : "bg-foreground text-primary-foreground") : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        </FadeInSection>

        <FadeInSection delay={80}>
          <ol className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-3" aria-label="How strain builds">
            {step(STEPS[0])}
            {arrow}
            {step(STEPS[1])}
            <li
              className={`relative flex items-center justify-center overflow-hidden rounded-3xl bg-accent px-5 py-6 text-left md:text-center transition-all duration-500 md:w-44 md:flex-col ${
                withRecess ? "shadow-[0_0_0_6px_var(--lilac)] md:scale-105" : ""
              }`}
            >
              <WaveLines color="var(--primary-foreground)" />
              <span className="relative flex items-center gap-3 md:flex-col">
                <span className="relative flex size-10 items-center justify-center" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-primary-foreground/40 animate-[pulse-ring_2.4s_ease-out_infinite]" />
                  <span className="size-4 rounded-full bg-primary-foreground" />
                </span>
                <span className="font-serif text-xl font-bold leading-tight text-primary-foreground">Recess steps in here</span>
              </span>
            </li>
            {step(STEPS[2], withRecess)}
          </ol>
        </FadeInSection>

        <FadeInSection delay={160}>
          <div className="rounded-3xl bg-background px-2 pb-4 pt-6 md:px-8">
            <p className="mb-3 flex items-center gap-2 px-2 text-sm font-semibold text-foreground sm:hidden">
              <span className="size-3 rounded-sm bg-rose" aria-hidden="true" />
              Shaded: {threshold}
            </p>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="h-auto w-full"
              role="img"
              aria-label={
                withRecess
                  ? "With Recess, staff come down after each hard moment and strain stays below the line."
                  : `Without Recess, strain from each hard moment builds across the week until it crosses the line: ${threshold}.`
              }
            >
              <rect x={PAD.left} y={PAD.top} width={W - PAD.left - PAD.right} height={y(THRESHOLD) - PAD.top} fill="var(--rose)" opacity="0.25" />
              <text x={PAD.left + 8} y={PAD.top + 22} className="hidden fill-foreground font-sans text-[15px] font-semibold sm:block">
                {threshold}
              </text>
              <path
                d={`${withRecess ? paths.with : paths.without} L${x(100)},${y(0)} L${x(0)},${y(0)} Z`}
                fill={withRecess ? "var(--lilac)" : "var(--rose)"}
                opacity="0.45"
              />
              <path d={withRecess ? paths.without : paths.with} fill="none" stroke="var(--muted-foreground)" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.4" />
              <path
                key={String(withRecess)}
                d={withRecess ? paths.with : paths.without}
                fill="none"
                stroke="var(--foreground)"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
                style={{ strokeDasharray: 2000, animation: "draw-line 1.4s ease-out forwards" }}
              />
              {EVENTS.map((e, i) => (
                <g key={e.t}>
                  <circle cx={x(e.t)} cy={PAD.top - 20} r="13" fill="var(--foreground)" />
                  <text x={x(e.t)} y={PAD.top - 15} textAnchor="middle" className="fill-primary-foreground font-sans text-[15px] font-bold">
                    {i + 1}
                  </text>
                  {withRecess && <circle cx={x(e.t + 3)} cy={y(loadAt(e.t + 3, true))} r="8" fill="var(--accent)" stroke="var(--foreground)" strokeWidth="2" />}
                </g>
              ))}
              <text x={PAD.left} y={H - 8} className="hidden fill-muted-foreground font-sans text-[14px] sm:block">Monday</text>
              <text x={W - PAD.right} y={H - 8} textAnchor="end" className="hidden fill-muted-foreground font-sans text-[14px] sm:block">Friday</text>
            </svg>
            <p className="flex justify-between px-2 text-xs text-muted-foreground sm:hidden" aria-hidden="true">
              <span>Monday</span>
              <span>Friday</span>
            </p>
            <ol className="mt-4 grid grid-cols-1 gap-2 px-2 sm:grid-cols-2 md:grid-cols-4" aria-label="Hard moments on the chart">
              {events.map((ev, i) => (
                <li key={ev} className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-bold text-primary-foreground" aria-hidden="true">
                    {i + 1}
                  </span>
                  {ev}
                </li>
              ))}
            </ol>
          </div>
        </FadeInSection>

        <FadeInSection delay={200}>
          <p className="max-w-3xl font-serif text-xl font-medium leading-snug text-foreground text-pretty md:text-2xl">
            Recess steps in between overload and instability. Staff come down between shifts, and leaders see which teams are overloaded, before strain
            turns into absence or a resignation.
          </p>
        </FadeInSection>
      </div>
    </section>
  )
}
