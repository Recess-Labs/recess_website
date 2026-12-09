import { Plus } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { PrimaryCtas } from "@/components/home/home-ui"
import { WaveLines } from "@/components/home/wave-lines"
import { FAQ, SOURCES, type HomeCopy, type SourceId } from "@/lib/home-content"

export function FaqSection({ spelling }: { spelling: HomeCopy["spelling"] }) {
  const items = FAQ(spelling)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  return (
    <section aria-labelledby="faq-title" className="bg-secondary">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <FadeInSection>
          <h2 id="faq-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
            Questions people ask
          </h2>
        </FadeInSection>
        <div className="flex flex-col gap-2">
          {items.map((f) => (
            <details key={f.q} className="group rounded-3xl bg-background">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 p-5 font-serif text-lg font-semibold text-foreground md:p-6 [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-6 text-base leading-relaxed text-foreground md:px-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalCta({ extra }: { extra?: string }) {
  return (
    <section aria-labelledby="final-title" className="relative overflow-hidden bg-foreground">
      <WaveLines color="var(--lilac)" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 py-20 sm:px-6 lg:py-32">
        <FadeInSection className="flex max-w-4xl flex-col gap-6">
          <h2 id="final-title" className="font-serif text-[clamp(2rem,8vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-primary-foreground text-balance">
            If your staff deal with trauma as part of the job, let&apos;s talk.
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
            20 minutes. No pitch. Tell us what&apos;s happening with your staff, and we&apos;ll tell you honestly whether Recess can help.{" "}
            <strong className="font-semibold text-primary-foreground">Not the one who decides? Book anyway, and we&apos;ll help you make the case.</strong>
          </p>
          {extra && <p className="max-w-2xl text-lg leading-relaxed text-primary-foreground/85">{extra}</p>}
        </FadeInSection>
        <PrimaryCtas tone="light" reverse />
      </div>
    </section>
  )
}

export function SourcesList({ ids }: { ids: SourceId[] }) {
  return (
    <section aria-labelledby="sources-title" className="bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-12 sm:px-6">
        <h2 id="sources-title" className="font-serif text-lg font-bold text-foreground">
          Sources
        </h2>
        <ul className="grid gap-x-10 gap-y-2 md:grid-cols-2">
          {ids.map((id) => (
            <li key={id} className="text-sm leading-relaxed text-muted-foreground">
              <a href={SOURCES[id].href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-foreground">
                {SOURCES[id].name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.withrecess.com#organization",
        name: "Recess",
        legalName: "Recess Labs",
        alternateName: ["Recess, emotional infrastructure for frontline workers", "Recess Labs", "withrecess"],
        description:
          "Recess is emotional infrastructure for frontline workers. It helps nurses, care staff, teachers and first responders recover from trauma exposure after hard shifts, and gives leaders anonymous, team-level early warning before strain becomes sick leave or resignations.",
        url: "https://www.withrecess.com",
        logo: "https://www.withrecess.com/favicon.png",
        founder: [
          { "@type": "Person", name: "Kelz Bethel", jobTitle: "Cofounder & CEO" },
          { "@type": "Person", name: "Lisanne Fellinger", jobTitle: "Cofounder & CTO" },
        ],
        knowsAbout: [
          "Secondary traumatic stress",
          "Vicarious trauma",
          "Compassion fatigue",
          "Post-incident support",
          "Trauma-informed workplace",
          "Psychosocial risk",
          "Bilateral stimulation",
          "Staff wellbeing in care homes",
        ],
        sameAs: [
          "https://www.linkedin.com/company/withrecess",
          "https://www.crunchbase.com/organization/recess-labs",
          "https://open.spotify.com/show/2JDOlLsdj2PBoUjACmO7Wc",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.withrecess.com#website",
        name: "Recess",
        url: "https://www.withrecess.com",
        publisher: { "@id": "https://www.withrecess.com#organization" },
        inLanguage: "en",
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
