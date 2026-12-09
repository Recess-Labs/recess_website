import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { DeeperLink } from "@/components/home/home-ui"

const PARTS = [
  {
    name: "Recess Foundation",
    text: "Training and a clear plan for managers, so staff get the same support after hard incidents, whoever is on shift.",
    tag: "Start here. No app needed",
    href: "/solutions/foundation",
    tone: "bg-butter",
  },
  {
    name: "Recess Frontline Ally",
    text: "A 10-minute guided reset staff use between shifts.",
    tag: "For every member of staff",
    href: "/solutions/frontline-ally",
    tone: "bg-mint",
  },
  {
    name: "Recess Signal",
    text: "An early warning that shows which teams are struggling, from anonymous check-ins.",
    tag: "Comes with Frontline Ally",
    href: "/solutions/signal",
    tone: "bg-sky",
  },
]

export function SystemSection() {
  return (
    <section aria-labelledby="system-title" className="bg-secondary">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-28">
        <FadeInSection>
          <h2 id="system-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
            One system for frontline teams
          </h2>
        </FadeInSection>

        <ul className="grid gap-3 md:grid-cols-3">
          {PARTS.map((p, i) => (
            <li key={p.name}>
              <FadeInSection delay={i * 90} className="h-full">
                <Link
                  href={p.href}
                  className="group flex h-full flex-col gap-4 rounded-3xl bg-background p-6 transition-transform hover:-translate-y-1 md:p-8"
                >
                  <span className={`self-start rounded-full px-3 py-1 text-sm font-semibold text-foreground ${p.tone}`}>{p.tag}</span>
                  <h3 className="font-serif text-2xl font-bold text-foreground">{p.name}</h3>
                  <p className="text-base leading-relaxed text-foreground">{p.text}</p>
                  <span className="mt-auto inline-flex min-h-11 items-center gap-2 font-serif font-semibold text-foreground">
                    About {p.name.replace("Recess ", "")}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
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
