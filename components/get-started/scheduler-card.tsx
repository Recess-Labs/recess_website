import Image from "next/image"
import { Lock } from "lucide-react"

const people = [
  { name: "Kelz Bethel", role: "Cofounder & CEO", image: "/images/team/kelz-bethel.png" },
  { name: "Matthew Swartz", role: "Chief Psychology Officer", image: "/images/team/matthew-swartz.jpg" },
]

export function SchedulerCard() {
  return (
    <div id="book" className="scroll-mt-24 rounded-2xl border border-border/40 bg-secondary p-2 shadow-sm sm:p-6">
      <div className="flex flex-col gap-1 px-3 pt-3 pb-4 sm:px-0 sm:pt-0">
        <h2 className="font-serif text-xl font-bold text-foreground">Pick a time</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {"Choose a slot below. You won't leave this page."}
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border/40 bg-background">
        <iframe
          src="https://withrecess.pipedrive.com/scheduler/bE7DW9FO/insight-discussion"
          title="Book a 20-minute call with the Recess team"
          className="block h-[720px] w-full border-0 sm:h-[640px]"
          loading="eager"
          allowFullScreen
        />
      </div>

      <div className="flex flex-col gap-4 px-3 pt-5 pb-3 sm:px-0 sm:pb-0">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{"Who you'll speak with"}</p>
        <ul className="flex flex-col gap-3 sm:flex-row sm:gap-6">
          {people.map((person) => (
            <li key={person.name} className="flex items-center gap-3">
              <Image
                src={person.image || "/placeholder.svg"}
                alt=""
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-full border border-border/40 object-cover"
              />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">{person.name}</span>
                <span className="text-xs text-muted-foreground">{person.role}</span>
              </div>
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-2 border-t border-border/40 pt-4 text-sm font-medium text-foreground">
          <Lock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          Your conversation is confidential.
        </p>
      </div>
    </div>
  )
}
