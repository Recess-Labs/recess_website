import Link from "next/link"
import { ArrowRight, ChevronDown, ShieldCheck, Globe2, Quote } from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { FadeInSection } from "@/components/fade-in-section"
import { BookCta } from "@/components/regional/book-cta"
import { StickyCta } from "@/components/regional/sticky-cta"
import { IndustryHero } from "@/components/industry/industry-hero"
import { RecessSection } from "@/components/industry/recess-section"
import { AlternativesSection } from "@/components/industry/alternatives-section"
import { BusinessCaseSection } from "@/components/industry/business-case-section"
import { ACCENT_BG } from "@/components/industry/industry-utils"
import { INDUSTRIES, SHARED, type Industry } from "@/lib/industries"

const STAT_BG = ["bg-peach", "bg-sky", "bg-mint"]
const MOMENT_BG = ["bg-rose", "bg-sky", "bg-butter", "bg-mint", "bg-peach"]

function Moments({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="moments-heading" className="bg-background px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeInSection>
          <h2 id="moments-heading" className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Sound familiar?
          </h2>
        </FadeInSection>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 md:mt-12">
          {industry.moments.map((moment, i) => (
            <li key={moment}>
              <FadeInSection delay={i * 80} className="h-full">
                <div className={`flex h-full items-start gap-3 rounded-3xl p-5 sm:flex-col sm:gap-5 sm:p-6 ${MOMENT_BG[i % MOMENT_BG.length]}`}>
                  <Quote className="mt-0.5 size-5 shrink-0 text-foreground/40 sm:size-7" aria-hidden="true" />
                  <p className="text-pretty font-serif text-base font-medium leading-snug text-foreground sm:text-xl">{moment}</p>
                </div>
              </FadeInSection>
            </li>
          ))}
        </ul>

        <FadeInSection delay={200}>
          <p className="mt-8 max-w-3xl text-balance font-serif text-xl font-semibold leading-snug text-foreground sm:text-2xl md:mt-12">
            {industry.momentsClose}
          </p>
        </FadeInSection>
      </div>
    </section>
  )
}

function Stats({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="stats-heading" className="bg-secondary px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeInSection>
          <h2 id="stats-heading" className="max-w-3xl text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {industry.statsHeading}
          </h2>
        </FadeInSection>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-12 md:gap-4 lg:grid-cols-3">
          {industry.stats.map((stat, i) => (
            <li key={stat.value + i} className="sm:first:col-span-2 lg:first:col-span-1">
              <FadeInSection delay={i * 90} className="h-full">
                <figure className={`flex h-full flex-col gap-3 rounded-3xl p-6 sm:p-7 ${STAT_BG[i % STAT_BG.length]}`}>
                  <p className="font-serif text-5xl font-bold leading-none tracking-tight text-foreground lg:text-6xl">{stat.value}</p>
                  <p className="text-base font-medium leading-relaxed text-foreground">{stat.label}</p>
                  <figcaption className="mt-auto pt-2 text-xs leading-relaxed text-foreground/60">{stat.source}</figcaption>
                </figure>
              </FadeInSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function HowItWorks({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="how-heading" className="bg-secondary px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeInSection>
          <h2 id="how-heading" className="max-w-3xl text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {industry.howHeading}
          </h2>
        </FadeInSection>
        <ol className="relative mt-8 flex flex-col gap-6 md:mt-12 lg:grid lg:grid-cols-3 lg:gap-4">
          <span className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-foreground/15 lg:hidden" aria-hidden="true" />
          {industry.steps.map((step, i) => (
            <li key={step.title} className="relative">
              <FadeInSection delay={i * 90} className="h-full">
                <div className="flex h-full gap-4 lg:flex-col lg:rounded-3xl lg:bg-background lg:p-7">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full font-serif text-lg font-bold text-foreground ring-4 ring-secondary lg:ring-0 ${STAT_BG[i % STAT_BG.length]}`}
                  >
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1.5 pt-2 lg:pt-0">
                    <h3 className="font-serif text-lg font-semibold leading-snug text-foreground sm:text-xl">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{step.text}</p>
                  </div>
                </div>
              </FadeInSection>
            </li>
          ))}
        </ol>

        <FadeInSection delay={150}>
          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-mint/50 p-4 sm:p-5">
            <ShieldCheck className="size-5 shrink-0 text-foreground" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-foreground sm:text-base">
              <strong className="font-semibold">{industry.privacyLead}</strong> {SHARED.privacy}
            </p>
          </div>
          {industry.extraNote ? (
            <div className="mt-3 flex items-start gap-3 rounded-2xl bg-sky/70 p-4 sm:p-5">
              <Globe2 className="size-5 shrink-0 text-foreground" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-foreground sm:text-base">{industry.extraNote}</p>
            </div>
          ) : null}
        </FadeInSection>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <BookCta className="w-full sm:w-auto" />
          <p className="text-center text-sm text-muted-foreground sm:text-left">Free, 30 minutes, with our team.</p>
        </div>
      </div>
    </section>
  )
}

function Faqs({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="faq-heading" className="bg-secondary px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:gap-16">
        <FadeInSection className="lg:w-1/3">
          <h2 id="faq-heading" className="text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {industry.faqHeading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">Something else? Ask us on the call.</p>
        </FadeInSection>
        <div className="flex flex-col gap-3 lg:w-2/3">
          {industry.faqs.map((faq, i) => (
            <details key={faq.q} open={i === 0} className="group rounded-2xl bg-background p-5 sm:p-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-serif text-base font-semibold leading-snug text-foreground sm:text-lg [&::-webkit-details-marker]:hidden">
                <h3>{faq.q}</h3>
                <ChevronDown className="mt-0.5 size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Related({ industry }: { industry: Industry }) {
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug)
  return (
    <section aria-labelledby="related-heading" className="bg-background px-4 py-16 sm:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 id="related-heading" className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Recess for other frontline teams
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {others.map((other) => (
            <li key={other.slug}>
              <Link
                href={`/industries/${other.slug}`}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-primary-foreground"
              >
                {other.name}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Close({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="close-heading" className={`${ACCENT_BG[industry.accent]} px-4 py-16 sm:px-6 md:py-24`}>
      <FadeInSection className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
        <h2 id="close-heading" className="text-balance font-serif text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
          {industry.closeHeading}
        </h2>
        <p className="text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg">{industry.closeText}</p>
        <BookCta className="w-full sm:w-auto" />
        <p className="max-w-xl text-sm leading-relaxed text-foreground/70">{SHARED.notTheDecider}</p>
      </FadeInSection>
    </section>
  )
}

export function IndustryPage({ industry, territory = "us" }: { industry: Industry; territory?: "us" | "uk" }) {
  return (
    <PageWrapper>
      <IndustryHero industry={industry} />
      <RecessSection industry={industry} />
      <Moments industry={industry} />
      <Stats industry={industry} />
      <AlternativesSection industry={industry} />
      <BusinessCaseSection industry={industry} territory={territory} />
      <HowItWorks industry={industry} />
      <Faqs industry={industry} />
      <Related industry={industry} />
      <Close industry={industry} />
      <StickyCta />
    </PageWrapper>
  )
}
