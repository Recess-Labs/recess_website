import { Lock } from "lucide-react"

export function SchedulerCard() {
  return (
    <div id="book" className="scroll-mt-24 flex flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-border/40 bg-background shadow-sm">
        <iframe
          src="https://withrecess.pipedrive.com/scheduler/bE7DW9FO/insight-discussion"
          title="Book a 20-minute call with the Recess team"
          className="block h-[860px] w-full border-0 md:h-[720px]"
          loading="eager"
          allowFullScreen
        />
      </div>
      <p className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
        Your conversation is confidential.
      </p>
    </div>
  )
}
