import { Check, Lock, Users } from "lucide-react"
import { PhoneFrame } from "@/components/home/hero-media"

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div data-ui role="img" aria-label={label} className="w-full rounded-3xl bg-background p-5 shadow-[0_20px_40px_-24px_rgba(41,40,93,0.35)]">
      {children}
    </div>
  )
}

export function CheckinScreen() {
  return (
    <PhoneFrame className="mx-auto max-w-[12.5rem]">
      <img
        src="/images/app/results.jpg"
        alt="Recess app results: nervous system state Overwhelmed, and a chart showing she is carrying more strain than most people in her field"
        width={720}
        height={1280}
        loading="lazy"
        className="aspect-[9/13] w-full object-cover object-top"
      />
    </PhoneFrame>
  )
}

export function SessionScreen() {
  return (
    <Frame label="Recess session screen: a 10-minute reset with a dot moving side to side for guided eye movements">
      <p className="text-xs text-muted-foreground">Suggested for you · 10 minutes</p>
      <p className="mt-2 font-serif text-lg font-bold text-foreground">Come down after a hard shift</p>
      <div className="relative mt-4 flex h-20 items-center rounded-2xl bg-foreground px-3" aria-hidden="true">
        <span className="absolute left-3 size-5 rounded-full bg-mint" style={{ animation: "track-dot 2.4s ease-in-out infinite alternate" }} />
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-serif text-2xl font-bold tabular-nums text-foreground">07:18</span>
        <span className="text-xs text-muted-foreground">Eyes · Sound · Taps</span>
      </div>
    </Frame>
  )
}

export function DriveScreen() {
  return (
    <Frame label="Session complete: Priya rates herself calmer than before">
      <p className="text-xs text-muted-foreground">Session complete</p>
      <p className="mt-2 font-serif text-lg font-bold text-foreground">How do you feel now?</p>
      <div className="mt-4 flex items-end gap-3" aria-hidden="true">
        <div className="flex flex-1 flex-col gap-2">
          <span className="h-24 rounded-xl bg-butter" />
          <span className="text-center text-xs text-muted-foreground">Before</span>
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <span className="h-10 rounded-xl bg-mint" />
          <span className="text-center text-xs text-muted-foreground">After</span>
        </div>
      </div>
      <p className="mt-4 rounded-2xl bg-secondary px-4 py-3 text-sm text-foreground">Calmer. Ready to head home.</p>
    </Frame>
  )
}

const WEEKS = [38, 36, 40, 52, 61, 70]

export function SignalScreen() {
  const max = 80
  return (
    <Frame label="Recess Signal dashboard: team strain rising over the last three of six weeks, with a suggested next step">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Users className="size-3.5" aria-hidden="true" /> Day team · 14 staff
        </span>
        <span>Team results only</span>
      </div>
      <p className="mt-3 font-serif text-lg font-bold text-foreground">Strain rising for 3 weeks</p>
      <div className="mt-4 flex h-28 items-end gap-2" aria-hidden="true">
        {WEEKS.map((v, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center gap-1.5">
            <span className="flex w-full flex-1 items-end">
              <span className={`block w-full rounded-t-lg ${i >= 3 ? "bg-accent" : "bg-lilac"}`} style={{ height: `${(v / max) * 100}%` }} />
            </span>
            <span className="text-xs text-muted-foreground">W{i + 1}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-mint p-4">
        <p className="text-xs font-semibold text-foreground">Suggested next step</p>
        <p className="mt-1 text-sm leading-relaxed text-foreground">Run a team debrief this week. It&apos;s in your Foundation plan.</p>
      </div>
    </Frame>
  )
}
