import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, ChevronDown, ShieldCheck, Globe2 } from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { FadeInSection } from "@/components/fade-in-section"
import { BookCta } from "@/components/regional/book-cta"
import { StickyCta } from "@/components/regional/sticky-cta"
import { INDUSTRIES, SHARED, type Industry } from "@/lib/industries"

const ACCENT_BG: Record<Industry["accent"], string> = {
  blush: "bg-blush",
  peach: "bg-peach",
  mint: "bg-mint",
  sky: "bg-sky",
  butter: "bg-butter",
  rose: "bg-rose",
}

const STAT_BG = ["bg-peach", "bg-sky", "bg-mint"]

function BusinessCaseLink({ label, tone = "dark" }: { label: string; tone?: "dark" | "light" }) {
  const styles =
    tone === "dark"
      ? "text-foreground decoration-foreground/30 hover:decoration-foreground"
      : "text-primary-foreground decoration-primary-foreground/40 hover:decoration-primary-foreground"
  return (
    <Link
      href={SHARED.businessCaseHref}
      className={`group inline font-serif font-semibold underline underline-offset-4 transition-colors ${styles}`}
    >
      {label}
      <ArrowUpRight className="ml-1 inline size-4 align-[-2px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  )
}

function Hero({ industry }: { industry: Industry }) {
  return (
    <section className={`${ACCENT_BG[industry.accent]} px-4 pb-14 pt-6 sm:px-6 md:pb-20 md:pt-10`}>
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-foreground/70 md:mb-10">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-foreground">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/industries" className="hover:text-foreground">Industries</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-foreground">{industry.name}</li>
          </ol>
        </nav>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
          <div className="flex flex-col gap-6 lg:w-[54%]">
            <p className="text-sm font-medium text-foreground/70">For {industry.audience.toLowerCase()}</p>
            <h1 className="text-balance font-serif text-[2rem] font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
              {industry.h1}
            </h1>
            <p className="text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg">{industry.intro}</p>
            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:gap-6">
              <BookCta className="w-full sm:w-auto" />
              <BusinessCaseLink label={SHARED.businessCaseLabel} />
            </div>
            <p className="text-sm leading-relaxed text-foreground/70">{industry.heroUnder}</p>
          </div>

          <figure className="relative lg:w-[46%]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-foreground/10 sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image
                src={industry.image.src}
                alt={industry.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-foreground/80 to-transparent" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 sm:p-6">
                <span className="text-sm text-primary-foreground/80">Recess, on shift</span>
                <span className="text-pretty font-serif text-xl font-semibold leading-snug text-primary-foreground sm:text-2xl">
                  {industry.image.caption}
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Moments({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="moments-heading" className="bg-foreground px-4 py-16 text-primary-foreground sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeInSection>
          <h2 id="moments-heading" className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Sound familiar?
          </h2>
        </FadeInSection>
        <ul className="mt-8 grid gap-3 md:mt-12 md:grid-cols-2 md:gap-4">
          {industry.moments.map((moment, i) => (
            <li key={moment}>
              <FadeInSection delay={i * 80} className="h-full">
                <p className="h-full rounded-2xl bg-primary-foreground/[0.07] p-5 text-base leading-relaxed text-primary-foreground/90 sm:p-6 sm:text-lg">
                  {moment}
                </p>
              </FadeInSection>
            </li>
          ))}
        </ul>
        <FadeInSection delay={200}>
          <p className="mt-10 max-w-3xl text-balance font-serif text-2xl font-semibold leading-snug text-mint sm:text-3xl md:mt-14">
            {industry.momentsClose}
          </p>
        </FadeInSection>
      </div>
    </section>
  )
}

function Stats({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="stats-heading" className="bg-background px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeInSection>
          <h2 id="stats-heading" className="max-w-3xl text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {industry.statsHeading}
          </h2>
        </FadeInSection>
        <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3">
          {industry.stats.map((stat, i) => (
            <li key={stat.value + i}>
              <FadeInSection delay={i * 90} className="h-full">
                <figure className={`flex h-full flex-col gap-4 rounded-3xl p-6 sm:p-7 ${STAT_BG[i % STAT_BG.length]}`}>
                  <p className="font-serif text-5xl font-bold leading-none tracking-tight text-foreground sm:text-[3.25rem]">
                    {stat.value}
                  </p>
                  <p className="text-base leading-relaxed text-foreground">{stat.label}</p>
                  <figcaption className="mt-auto pt-2 text-sm leading-relaxed text-foreground/70">
                    Source: {stat.source}
                  </figcaption>
                </figure>
              </FadeInSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Gap({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="gap-heading" className="bg-secondary px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 md:flex-row md:gap-16">
        <FadeInSection className="md:w-3/5">
          <h2 id="gap-heading" className="text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {industry.gapHeading}
          </h2>
          <p className="mt-6 text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg">{industry.gap}</p>
        </FadeInSection>
        <FadeInSection delay={150} className="w-full md:w-2/5">
          <div className={`relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center overflow-hidden rounded-[2rem] ${ACCENT_BG[industry.accent]}`}>
            <Image
              src="/images/recess-app-phone.png"
              alt="The Recess app on a phone, showing a daily check-in and a weekly view of stress"
              width={1394}
              height={1748}
              sizes="(min-width: 768px) 30vw, 70vw"
              className="h-[88%] w-auto object-contain"
            />
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

function HowItWorks({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="how-heading" className="bg-background px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <FadeInSection>
          <h2 id="how-heading" className="max-w-3xl text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {industry.howHeading}
          </h2>
        </FadeInSection>
        <ol className="mt-8 grid gap-4 md:mt-12 md:grid-cols-3">
          {industry.steps.map((step, i) => (
            <li key={step.title}>
              <FadeInSection delay={i * 90} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-3xl bg-secondary p-6 sm:p-7">
                  <span
                    aria-hidden="true"
                    className={`flex size-11 items-center justify-center rounded-full font-serif text-lg font-bold text-foreground ${STAT_BG[i % STAT_BG.length]}`}
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-serif text-xl font-semibold leading-snug text-foreground">{step.title}</h3>
                  <p className="text-base leading-relaxed text-foreground/80">{step.text}</p>
                </div>
              </FadeInSection>
            </li>
          ))}
        </ol>

        <FadeInSection delay={150}>
          <div className="mt-6 flex flex-col gap-4 rounded-3xl bg-mint/40 p-5 sm:flex-row sm:items-start sm:p-6">
            <ShieldCheck className="size-6 shrink-0 text-foreground" aria-hidden="true" />
            <p className="text-base leading-relaxed text-foreground">
              <strong className="font-semibold">{industry.privacyLead}</strong> {SHARED.privacy}
            </p>
          </div>
          {industry.extraNote ? (
            <div className="mt-3 flex flex-col gap-4 rounded-3xl bg-sky/60 p-5 sm:flex-row sm:items-start sm:p-6">
              <Globe2 className="size-6 shrink-0 text-foreground" aria-hidden="true" />
              <p className="text-base leading-relaxed text-foreground">{industry.extraNote}</p>
            </div>
          ) : null}
        </FadeInSection>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <BookCta className="w-full sm:w-auto" />
          <p className="text-sm text-muted-foreground">Free, 30 minutes, with someone from our team.</p>
        </div>
      </div>
    </section>
  )
}

function BusinessCase({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="case-heading" className="bg-background px-4 pb-16 sm:px-6 md:pb-24">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-foreground px-5 py-12 text-primary-foreground sm:px-10 md:px-14 md:py-16">
        <FadeInSection>
          <h2 id="case-heading" className="max-w-3xl text-balance font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            {industry.caseHeading}
          </h2>
        </FadeInSection>
        <dl className="mt-8 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-10">
          {industry.caseItems.map((item, i) => (
            <FadeInSection key={item.title} delay={i * 90}>
              <div className="flex flex-col gap-3">
                <dt className="font-serif text-lg font-semibold text-mint">{item.title}</dt>
                <dd className="text-base leading-relaxed text-primary-foreground/85">{item.text}</dd>
              </div>
            </FadeInSection>
          ))}
        </dl>
        <div className="mt-10 flex flex-col gap-2 md:mt-12">
          <BusinessCaseLink label={industry.caseCta} tone="light" />
          <p className="text-sm text-primary-foreground/70">{SHARED.businessCaseNote}</p>
        </div>
      </div>
    </section>
  )
}

function Faqs({ industry }: { industry: Industry }) {
  return (
    <section aria-labelledby="faq-heading" className="bg-secondary px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:gap-16">
        <FadeInSection className="md:w-1/3">
          <h2 id="faq-heading" className="text-balance font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {industry.faqHeading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground/80">
            Something else on your mind? Ask us on the call.
          </p>
        </FadeInSection>
        <div className="flex flex-col gap-3 md:w-2/3">
          {industry.faqs.map((faq, i) => (
            <details
              key={faq.q}
              open={i === 0}
              className="group rounded-2xl bg-background p-5 transition-colors open:bg-background sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-serif text-lg font-semibold leading-snug text-foreground [&::-webkit-details-marker]:hidden">
                <h3>{faq.q}</h3>
                <ChevronDown className="mt-1 size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-base leading-relaxed text-foreground/80">{faq.a}</p>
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
      <FadeInSection className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <h2 id="close-heading" className="text-balance font-serif text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
          {industry.closeHeading}
        </h2>
        <p className="text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg">{industry.closeText}</p>
        <BookCta className="w-full sm:w-auto" />
        <p className="max-w-xl text-sm leading-relaxed text-foreground/70">
          {SHARED.underButton} {SHARED.notTheDecider}
        </p>
      </FadeInSection>
    </section>
  )
}

export function IndustryPage({ industry }: { industry: Industry }) {
  return (
    <PageWrapper>
      <Hero industry={industry} />
      <Moments industry={industry} />
      <Stats industry={industry} />
      <Gap industry={industry} />
      <HowItWorks industry={industry} />
      <BusinessCase industry={industry} />
      <Faqs industry={industry} />
      <Related industry={industry} />
      <Close industry={industry} />
      <StickyCta />
    </PageWrapper>
  )
}
