import { UserRound, Scale, HeartHandshake, Wallet, Check } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { BookCta } from "@/components/regional/book-cta"
import { BusinessCaseLink } from "@/components/industry/business-case-link"
import { SHARED, type Industry, type CaseItem } from "@/lib/industries"

function tenTimes(figure: string) {
  const match = figure.match(/^([£$€])([\d,]+)(.*)$/)
  if (!match) return null
  const [, prefix, digits, suffix] = match
  const value = Number(digits.replace(/,/g, "")) * 10
  return `${prefix}${value.toLocaleString("en-US")}${suffix}`
}

function sentences(text: string) {
  return text.split(/(?<=\.)\s+(?=[A-Z])/).filter(Boolean)
}

function CostCard({ item }: { item: CaseItem }) {
  const ten = item.figure ? tenTimes(item.figure) : null
  return (
    <div className="flex h-full flex-col gap-6 rounded-3xl bg-mint p-6 text-foreground sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-background/60">
          <Wallet className="size-5" aria-hidden="true" />
        </span>
        <h3 className="font-serif text-lg font-semibold">{item.title}</h3>
      </div>

      {item.figure ? (
        <div className="flex flex-col gap-2">
          <p className="font-serif text-5xl font-bold leading-none tracking-tight sm:text-7xl">{item.figure}</p>
          <p className="text-base font-medium leading-relaxed">{item.figureNote}</p>
        </div>
      ) : (
        <p className="text-pretty font-serif text-xl font-semibold leading-snug sm:text-2xl">{sentences(item.text)[0]}</p>
      )}

      {ten ? (
        <div className="flex flex-col gap-3 rounded-2xl bg-background/60 p-4">
          <ul className="flex flex-wrap gap-1.5" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, i) => (
              <li
                key={i}
                className="hero-rise flex size-7 items-center justify-center rounded-full bg-foreground sm:size-8"
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <UserRound className="size-4 text-mint" />
              </li>
            ))}
          </ul>
          <p className="text-sm leading-relaxed">
            If ten people leave this year, that&apos;s <strong className="font-serif text-base font-bold">{ten}</strong>.
          </p>
        </div>
      ) : null}

      <p className="mt-auto text-sm leading-relaxed text-foreground/70">We&apos;ll work out your real number with you on the call.</p>
    </div>
  )
}

function RulesCard({ item }: { item: CaseItem }) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-3xl bg-primary-foreground/[0.07] p-6 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-sky">
          <Scale className="size-5 text-foreground" aria-hidden="true" />
        </span>
        <h3 className="font-serif text-lg font-semibold text-primary-foreground">{item.title}</h3>
      </div>
      <ul className="flex flex-col gap-3">
        {sentences(item.text).map((s) => (
          <li key={s} className="flex gap-2.5 text-sm leading-relaxed text-primary-foreground/80">
            <Check className="mt-0.5 size-4 shrink-0 text-mint" strokeWidth={3} aria-hidden="true" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function WhyCard({ item }: { item: CaseItem }) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-3xl bg-primary-foreground/[0.07] p-6 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-rose">
          <HeartHandshake className="size-5 text-foreground" aria-hidden="true" />
        </span>
        <h3 className="font-serif text-lg font-semibold text-primary-foreground">{item.title}</h3>
      </div>
      <p className="text-pretty font-serif text-lg font-medium leading-snug text-primary-foreground sm:text-xl">{item.text}</p>
    </div>
  )
}

export function BusinessCaseSection({ industry, territory = "us" }: { industry: Industry; territory?: "us" | "uk" }) {
  const [cost, rules, why] = industry.caseItems[territory]
  return (
    <section aria-labelledby="case-heading" className="bg-background px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-foreground px-4 py-10 text-primary-foreground sm:px-8 md:py-14 lg:px-12">
        <FadeInSection className="flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-mint">The business case</p>
          <h2 id="case-heading" className="max-w-2xl text-balance font-serif text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {industry.caseHeading}
          </h2>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/70">
            Three reasons this belongs in this year&apos;s budget, not next year&apos;s.
          </p>
        </FadeInSection>

        <div className="mt-8 grid gap-3 md:mt-10 md:grid-cols-2 md:gap-4 lg:grid-cols-5">
          {cost ? (
            <FadeInSection className="md:col-span-2 lg:col-span-3 lg:row-span-2">
              <CostCard item={cost} />
            </FadeInSection>
          ) : null}
          {rules ? (
            <FadeInSection delay={90} className="lg:col-span-2">
              <RulesCard item={rules} />
            </FadeInSection>
          ) : null}
          {why ? (
            <FadeInSection delay={180} className="lg:col-span-2">
              <WhyCard item={why} />
            </FadeInSection>
          ) : null}
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-primary-foreground/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <BusinessCaseLink label={industry.caseCta} tone="light" />
            <p className="text-center text-sm text-primary-foreground/60 sm:text-left">{SHARED.businessCaseNote}</p>
          </div>
          <BookCta tone="light" className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  )
}
