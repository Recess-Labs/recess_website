const PLOT = { left: 56, right: 464, top: 28, baseline: 200, bottom: 232 }
const SHIFT_WIDTH = (PLOT.right - PLOT.left) / 5

function repeatedExposurePath() {
  const troughs = [200, 178, 158, 142, 130]
  const peaks = [72, 62, 54, 48, 44]
  let prev = PLOT.baseline
  let d = `M${PLOT.left} ${prev}`
  troughs.forEach((trough, i) => {
    const x0 = PLOT.left + i * SHIFT_WIDTH
    const peak = peaks[i]
    d += ` L${x0 + 14} ${prev} C${x0 + 24} ${prev} ${x0 + 28} ${peak} ${x0 + 36} ${peak}`
    d += ` C${x0 + 52} ${peak} ${x0 + 62} ${trough} ${x0 + SHIFT_WIDTH} ${trough}`
    prev = trough
  })
  return d
}

function singleShiftPath() {
  const x0 = PLOT.left
  return `M${x0} 200 L${x0 + 14} 200 C${x0 + 24} 200 ${x0 + 28} 72 ${x0 + 36} 72 C${x0 + 60} 72 ${x0 + 90} 196 ${x0 + 150} 200 L${PLOT.right} 200`
}

function RevealRect({ delay, duration }: { delay: string; duration: string }) {
  return (
    <rect x="0" y="0" width="0" height="260" className="sci-reveal-rect">
      <animate attributeName="width" from="0" to="480" begin={delay} dur={duration} fill="freeze" calcMode="spline" keySplines="0.2 0.7 0.3 1" keyTimes="0;1" />
    </rect>
  )
}

export function ActivationChart() {
  return (
    <figure className="flex w-full max-w-xl lg:max-w-none flex-col gap-4 rounded-2xl border border-border/60 bg-background p-4 sm:p-6">
      <figcaption className="flex flex-col gap-1">
        <span className="font-serif text-xs font-semibold uppercase tracking-widest text-accent">Fig. 1</span>
        <span className="font-serif text-base font-semibold text-foreground">Stress activation across repeated shifts</span>
      </figcaption>
      <svg
        viewBox="0 0 480 260"
        className="h-auto w-full"
        role="img"
        aria-label="Illustrative chart. After one hard shift, activation spikes then returns to baseline. With repeated exposure, each shift starts from a higher level and the body never fully comes back down."
      >
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line
            key={i}
            x1={PLOT.left + i * SHIFT_WIDTH}
            x2={PLOT.left + i * SHIFT_WIDTH}
            y1={PLOT.top}
            y2={PLOT.bottom}
            className="stroke-foreground/15"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <line x1={PLOT.left} x2={PLOT.right} y1={PLOT.bottom} y2={PLOT.bottom} className="stroke-foreground/40" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line x1={PLOT.left} x2={PLOT.left} y1={PLOT.top} y2={PLOT.bottom} className="stroke-foreground/40" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <line
          x1={PLOT.left}
          x2={PLOT.right}
          y1={PLOT.baseline}
          y2={PLOT.baseline}
          className="stroke-foreground/30"
          strokeWidth="1"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
        />
        <text x={PLOT.right} y={PLOT.baseline + 14} textAnchor="end" className="fill-muted-foreground text-[18px] sm:text-[12px]">
          Resting baseline
        </text>
        <text
          x={18}
          y={(PLOT.top + PLOT.bottom) / 2}
          textAnchor="middle"
          transform={`rotate(-90 18 ${(PLOT.top + PLOT.bottom) / 2})`}
          className="fill-muted-foreground text-[18px] sm:text-[12px]"
        >
          Activation
        </text>
        {[1, 2, 3, 4, 5].map((n) => (
          <text
            key={n}
            x={PLOT.left + (n - 0.5) * SHIFT_WIDTH}
            y={PLOT.bottom + 18}
            textAnchor="middle"
            className="fill-muted-foreground text-[18px] sm:text-[12px]"
          >
            {`Shift ${n}`}
          </text>
        ))}
        <defs>
          <clipPath id="sci-reveal-single">
            <RevealRect delay="0.2s" duration="1.6s" />
          </clipPath>
          <clipPath id="sci-reveal-repeated">
            <RevealRect delay="0.9s" duration="2.4s" />
          </clipPath>
        </defs>
        <path
          d={singleShiftPath()}
          fill="none"
          className="stroke-accent"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          clipPath="url(#sci-reveal-single)"
        />
        <path
          d={repeatedExposurePath()}
          fill="none"
          className="stroke-foreground"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          clipPath="url(#sci-reveal-repeated)"
        />
      </svg>
      <ul className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:gap-6">
        <li className="flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full bg-accent" aria-hidden="true" />
          One hard shift, then recovery
        </li>
        <li className="flex items-center gap-2">
          <span className="h-0.5 w-5 rounded-full bg-foreground" aria-hidden="true" />
          Repeated exposure
        </li>
      </ul>
      <p className="text-xs leading-relaxed text-muted-foreground">Illustrative, not patient data.</p>
    </figure>
  )
}

export function BilateralStimulation() {
  return (
    <figure className="flex flex-col gap-3 rounded-xl bg-[#F5F5FF] p-5">
      <span className="font-serif text-xs font-semibold uppercase tracking-widest text-accent">Bilateral stimulation</span>
      <div className="flex items-center gap-3" aria-hidden="true">
      <span className="font-serif text-xs font-semibold text-accent">L</span>
      <div className="relative h-10 flex-1">
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-foreground/20" />
        <div className="absolute left-0 top-1/2 size-2 -translate-y-1/2 rounded-full bg-foreground/30" />
        <div className="absolute right-0 top-1/2 size-2 -translate-y-1/2 rounded-full bg-foreground/30" />
        <div className="sci-bilateral absolute top-1/2 left-0 size-6 -translate-y-1/2 rounded-full bg-foreground shadow-[0_0_0_6px_rgba(141,122,160,0.25)]" />
      </div>
      <span className="font-serif text-xs font-semibold text-accent">R</span>
      </div>
      <figcaption className="text-sm leading-relaxed text-muted-foreground">
        The eyes follow a dot moving steadily from side to side. Sounds and taps alternate left and right in the same rhythm.
      </figcaption>
    </figure>
  )
}

function ecgPath(beatXs: number[], midY: number, width: number) {
  let d = `M0 ${midY}`
  beatXs.forEach((x) => {
    d += ` L${x - 10} ${midY} L${x - 6} ${midY - 4} L${x - 3} ${midY} L${x} ${midY + 5} L${x + 4} ${midY - 30} L${x + 8} ${midY + 10} L${x + 11} ${midY}`
    d += ` L${x + 20} ${midY} C${x + 24} ${midY - 8} ${x + 30} ${midY - 8} ${x + 34} ${midY}`
  })
  return `${d} L${width} ${midY}`
}

const CALM_BEATS = [30, 92, 168, 222, 304, 360]
const STRESSED_BEATS = [30, 82, 134, 186, 238, 290, 342]

function IntervalMarks({ beats, y }: { beats: number[]; y: number }) {
  return (
    <g>
      {beats.slice(0, -1).map((x, i) => {
        const next = beats[i + 1]
        return (
          <g key={x}>
            <line x1={x + 4} x2={next + 4} y1={y} y2={y} className="stroke-accent" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <line x1={x + 4} x2={x + 4} y1={y - 3} y2={y + 3} className="stroke-accent" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <text x={(x + next) / 2 + 4} y={y + 16} textAnchor="middle" className="fill-muted-foreground text-[15px] sm:text-[11px]">
              {`${Math.round((next - x) * 13.5)}ms`}
            </text>
          </g>
        )
      })}
    </g>
  )
}

export function HrvTraces() {
  return (
    <figure className="flex w-full max-w-xl lg:max-w-none flex-col gap-5 rounded-2xl border border-border/60 bg-background p-4 sm:p-6">
      <figcaption className="flex flex-col gap-1">
        <span className="font-serif text-xs font-semibold uppercase tracking-widest text-accent">Fig. 2</span>
        <span className="font-serif text-base font-semibold text-foreground">Heart rate variability, calm vs. stressed</span>
      </figcaption>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold leading-snug text-foreground text-pretty">Calm: the gaps between beats vary (higher HRV)</p>
        <svg viewBox="0 0 400 88" className="h-auto w-full" role="img" aria-label="Heartbeat trace with unevenly spaced beats, showing higher heart rate variability.">
          <path d={ecgPath(CALM_BEATS, 44, 400)} fill="none" className="stroke-foreground" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <IntervalMarks beats={CALM_BEATS} y={64} />
        </svg>
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold leading-snug text-foreground text-pretty">Stressed: the gaps become rigid and even (lower HRV)</p>
        <svg viewBox="0 0 400 88" className="h-auto w-full" role="img" aria-label="Heartbeat trace with faster, evenly spaced beats, showing lower heart rate variability.">
          <path d={ecgPath(STRESSED_BEATS, 44, 400)} fill="none" className="stroke-foreground" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <IntervalMarks beats={STRESSED_BEATS} y={64} />
        </svg>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">Illustrative traces, not patient data.</p>
    </figure>
  )
}
