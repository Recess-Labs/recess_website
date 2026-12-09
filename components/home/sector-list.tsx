import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { sectorLine, type Sector } from "@/lib/home-content"

export function SectorList({ sectors }: { sectors: Sector[] }) {
  return (
    <section aria-labelledby="sectors-title" className="bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-28">
        <FadeInSection>
          <h2 id="sectors-title" className="max-w-4xl font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground text-balance">
            Built for the people who hold everyone else&apos;s worst days
          </h2>
        </FadeInSection>

        <ul className="grid gap-x-10 md:grid-cols-2">
          {sectors.map((s, i) => (
            <li key={s.slug}>
              <FadeInSection delay={(i % 4) * 60}>
                <Link
                  href={`/industries/${s.slug}`}
                  className="group flex items-center gap-4 rounded-2xl px-2 py-5 transition-colors hover:bg-secondary md:px-4"
                >
                  <span className="flex flex-1 flex-col gap-1">
                    <span className="font-serif text-xl font-bold text-foreground md:text-2xl">{s.name}</span>
                    <span className="text-base leading-relaxed text-muted-foreground">{sectorLine(s.slug)}</span>
                  </span>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground transition-colors group-hover:bg-foreground group-hover:text-primary-foreground">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              </FadeInSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
