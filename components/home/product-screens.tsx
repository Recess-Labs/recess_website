import { Check, Lock, Users } from "lucide-react"

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div data-ui role="img" aria-label={label} className="w-full rounded-3xl bg-background p-5 shadow-[0_20px_40px_-24px_rgba(41,40,93,0.35)]">
      {children}
    </div>
  )
}

export function CheckinScreen() {
  return (
    <Frame label="Recess check-in screen asking how Priya is doing, with Still wired selected">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>End of shift check-in</span>
        <span className="flex items-center gap-1">
          <Lock className="size-3" aria-hidden="true" /> Anonymous
        </span>
      </div>
      <p className="mt-3 font-serif text-lg font-bold text-foreground">How are you doing right now?</p>
      <div className="mt-4 flex flex-col gap-2" aria-hidden="true">
        {[
          ["Settled", "bg-mint", false],
          ["A bit tense", "bg-sky", false],
          ["Still wired", "bg-butter", true],
          ["Heavy", "bg-lilac", false],
        ].map(([l, tone, on]) => (
          <span
            key={l as string}
            className={`flex items-center gap-3 rounded-2xl px-4 py-3 font-serif text-sm font-medium text-foreground ${on ? "bg-foreground text-primary-foreground" : "bg-secondary"}`}
          >
            <span className={`size-3 rounded-full ${tone}`} />
            {l}
            {on && <Check className="ml-auto size-4" />}
          </span>
        ))}
      </div>
    </Frame>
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
