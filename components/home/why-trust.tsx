import Link from "next/link"
import { ShieldCheck } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { DeeperLink, PrimaryCtas, SourceLink } from "@/components/home/home-ui"
import { BUSINESS_CASE_URL, type HomeCopy } from "@/lib/home-content"

export function WhyNow({ reasons }: { reasons: HomeCopy["whyNow"] }) {
  return (
    <section aria-labelledby="why-title" className="bg-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 lg:py-28">
        <FadeInSection>
          <h2 id="why-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-primary-foreground">
            Why this can&apos;t wait
          </h2>
        </FadeInSection>
        <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <FadeInSection delay={(i % 2) * 80} className="flex flex-col gap-3">
                <h3 className="font-serif text-2xl font-bold text-mint">{r.title}</h3>
                <p className="text-lg leading-relaxed text-primary-foreground">{r.text}</p>
                {r.source && (
                  <p className="text-sm text-primary-foreground/70">
                    Source: <SourceLink id={r.source} />
                  </p>
                )}
              </FadeInSection>
            </li>
          ))}
        </ul>
        <PrimaryCtas tone="light" reverse />
      </div>
    </section>
  )
}

export function TrustSection({ copy }: { copy: HomeCopy }) {
  return (
    <section aria-labelledby="trust-title" className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <FadeInSection className="flex flex-col gap-6">
          <h2 id="trust-title" className="font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground text-balance">
            Built for trust, not monitoring
          </h2>
          <p className="flex items-start gap-3 rounded-3xl bg-mint p-5 text-base font-medium leading-relaxed text-foreground">
            <ShieldCheck className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            {copy.dataLine}
          </p>
          {copy.trustExtras.map((t) => (
            <p key={t} className="text-base leading-relaxed text-muted-foreground">
              {t}
            </p>
          ))}
        </FadeInSection>

        <ul className="flex flex-col gap-3">
          {copy.trust.map((t, i) => (
            <li key={t.title}>
              <FadeInSection delay={i * 70}>
                <div className="flex flex-col gap-2 rounded-3xl bg-secondary p-6">
                  <h3 className="font-serif text-xl font-bold text-foreground">{t.title}</h3>
                  <p className="text-base leading-relaxed text-foreground">{t.text}</p>
                  {t.link && <DeeperLink href={t.link.href}>{t.link.label}</DeeperLink>}
                </div>
              </FadeInSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function BusinessCase() {
  return (
    <section aria-labelledby="case-title" className="bg-butter">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-12 lg:py-20">
        <FadeInSection className="flex max-w-2xl flex-col gap-3">
          <h2 id="case-title" className="font-serif text-[clamp(1.5rem,6vw,2.5rem)] font-bold leading-tight tracking-[-0.02em] text-foreground">
            Need to convince your leadership?
          </h2>
          <p className="text-lg leading-relaxed text-foreground">
            Get a one-page business case for your sector, with the costs, the rules and what Recess changes, ready to forward.
          </p>
        </FadeInSection>
        <Link
          href={BUSINESS_CASE_URL}
          className="inline-flex h-13 w-full shrink-0 items-center justify-center rounded-full bg-foreground px-7 font-serif text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 md:w-auto"
        >
          Get the business case
        </Link>
      </div>
    </section>
  )
}
