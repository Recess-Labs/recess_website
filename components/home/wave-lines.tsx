const WAVES = [
  {
    a: "M-100 350 C100 200 300 500 600 300 S900 100 1100 350 S1300 500 1500 350",
    b: "M-100 380 C100 250 300 450 600 350 S900 150 1100 300 S1300 450 1500 380",
    w: 2,
    o: 0.35,
    dur: "8s",
  },
  {
    a: "M-100 420 C150 300 350 550 650 380 S950 200 1150 420 S1350 550 1550 420",
    b: "M-100 440 C150 350 350 500 650 420 S950 250 1150 380 S1350 500 1550 440",
    w: 1.5,
    o: 0.25,
    dur: "10s",
  },
  {
    a: "M-100 490 C200 400 400 600 700 450 S1000 300 1200 490 S1400 600 1600 490",
    b: "M-100 470 C200 380 400 560 700 430 S1000 320 1200 470 S1400 560 1600 470",
    w: 1,
    o: 0.18,
    dur: "12s",
  },
]

/** The flowing Recess lines from the original site, used as a quiet motif behind sections. */
export function WaveLines({ className = "", color = "var(--accent)" }: { className?: string; color?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      preserveAspectRatio="none"
      viewBox="0 0 1400 800"
      fill="none"
    >
      {WAVES.map((wv) => (
        <path key={wv.dur} d={wv.a} stroke={color} strokeWidth={wv.w} opacity={wv.o} vectorEffect="non-scaling-stroke">
          <animate attributeName="d" dur={wv.dur} repeatCount="indefinite" values={`${wv.a};${wv.b};${wv.a}`} />
        </path>
      ))}
    </svg>
  )
}
