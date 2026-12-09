import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { DeeperLink } from "@/components/home/home-ui"

function FoundationVisual() {
  return (
    <div className="flex flex-col gap-2 rounded-2xl bg-background p-4 shadow-sm">
      <p className="text-xs font-semibold text-muted-foreground">After a hard incident</p>
      {["Check in with the team", "Offer a reset before they leave", "Follow up next shift"].map((s, i) => (
        <span key={s} className="flex items-center gap-2 text-sm font-medium text-foreground">
          <span className={`flex size-5 shrink-0 items-center justify-center rounded-full ${i < 2 ? "bg-foreground text-primary-foreground" : "bg-lilac"}`}>
            {i < 2 && <Check className="size-3" />}
          </span>
          {s}
        </span>
      ))}
    </div>
  )
}

function AllyVisual() {
  return (
    <div className="flex flex-col gap-3 rounded-2xl bg-background p-4 shadow-sm">
      <p className="text-xs font-semibold text-muted-foreground">Come down after a hard shift</p>
      <div className="relative flex h-10 items-center rounded-full bg-foreground px-2">
        <span className="absolute size-5 rounded-full bg-mint" style={{ animation: "track-dot 2.4s ease-in-out infinite alternate" }} />
      </div>
      <p className="font-serif text-2xl font-bold tabular-nums text-foreground">10:00</p>
    </div>
  )
}

function SignalVisual() {
  const teams = [
    { n: "Night team", v: 82, flag: true },
    { n: "Day team", v: 46, flag: false },
    { n: "Weekend", v: 58, flag: false },
  ]
  return (
    <div className="flex flex-col gap-2.5 rounded-2xl bg-background p-4 shadow-sm">
      <p className="text-xs font-semibold text-muted-foreground">Team strain this week</p>
      {teams.map((t) => (
        <div key={t.n} className="flex flex-col gap-1">
          <span className="flex justify-between text-xs font-medium text-foreground">
            {t.n}
            {t.flag && <span className="font-semibold text-accent">Act now</span>}
          </span>
          <span className="h-2 rounded-full bg-secondary">
            <span className={`block h-2 rounded-full ${t.flag ? "bg-accent" : "bg-sky"}`} style={{ width: `${t.v}%` }} />
          </span>
        </div>
      ))}
    </div>
  )
}

const PARTS = [
  {
    name: "Recess Foundation",
    text: "Training and a clear plan for managers, so staff get the same support after hard incidents, whoever is on shift.",
    tag: "For managers. No app needed",
    href: "/solutions/foundation",
    tone: "bg-lilac",
    Visual: FoundationVisual,
  },
  {
    name: "Recess Frontline Ally",
    text: "A 10-minute guided reset staff use between shifts.",
    tag: "For every member of staff",
    href: "/solutions/frontline-ally",
    tone: "bg-mint",
    Visual: AllyVisual,
  },
  {
    name: "Recess Signal",
    text: "Early insight into which teams are struggling, from anonymous check-ins, so leaders can act before people leave.",
    tag: "For leaders. Early insight",
    href: "/solutions/signal",
    tone: "bg-sky",
    Visual: SignalVisual,
  },
]

export function SystemSection() {
  return (
    <section aria-labelledby="system-title" className="bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-28">
        <FadeInSection>
          <h2 id="system-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
            One system for frontline teams
          </h2>
        </FadeInSection>

        <ul className="grid gap-4 md:grid-cols-3">
          {PARTS.map((p, i) => (
            <li key={p.name}>
              <FadeInSection delay={i * 90} className="h-full">
                <Link
                  href={p.href}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-blush transition-transform hover:-translate-y-1"
                >
                  <div className={`flex flex-col gap-4 p-5 md:p-6 ${p.tone}`} aria-hidden="true">
                    <span className="self-start rounded-full bg-background/70 px-3 py-1 text-sm font-semibold text-foreground">{p.tag}</span>
                    <p.Visual />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6 md:p-8">
                    <p className="text-sm font-semibold text-muted-foreground md:hidden">{p.tag}</p>
                    <h3 className="font-serif text-2xl font-bold text-foreground">{p.name}</h3>
                    <p className="text-base leading-relaxed text-foreground">{p.text}</p>
                    <span className="mt-auto inline-flex min-h-11 items-center gap-2 font-serif font-semibold text-foreground">
                      About {p.name.replace("Recess ", "")}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </FadeInSection>
            </li>
          ))}
        </ul>

        <DeeperLink href="/solutions/implementation">See the full Recess system</DeeperLink>
      </div>
    </section>
  )
}
