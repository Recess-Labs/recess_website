import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { FadeInSection } from "@/components/fade-in-section"
import { BookCta } from "@/components/regional/book-cta"
import { INDUSTRIES, SITE_URL } from "@/lib/industries"

export const metadata: Metadata = {
  title: { absolute: "Mental Health Support for Frontline Workers by Industry | Recess" },
  description:
    "Recess gives trauma-exposed frontline teams a 10-minute way to reset during the shift. See how it works in care, hospitals, schools, emergency services and more.",
  alternates: { canonical: "/industries" },
}

const itemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Recess by industry",
  itemListElement: INDUSTRIES.map((i, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: i.name,
    url: `${SITE_URL}/industries/${i.slug}`,
  })),
}

export default function IndustriesPage() {
  return (
    <PageWrapper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList).replace(/</g, "\\u003c") }}
      />
      <section className="bg-blush px-4 pb-14 pt-10 sm:px-6 md:pb-20 md:pt-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          <h1 className="max-w-3xl text-balance font-serif text-[2rem] font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
            Support for every team that carries other people&apos;s worst days
          </h1>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg">
            Recess, emotional infrastructure for frontline workers, gives staff a 10-minute way to reset during the
            shift, and shows leaders where strain is building before people go off sick or leave. Choose your sector.
          </p>
        </div>
      </section>

      <section aria-label="Industries" className="bg-background px-4 py-14 sm:px-6 md:py-20">
        <ul className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, i) => (
            <li key={industry.slug}>
              <FadeInSection delay={(i % 4) * 70} className="h-full">
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-secondary transition-colors hover:bg-foreground"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={industry.image.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <h2 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary-foreground">
                      {industry.name}
                    </h2>
                    <p className="text-sm leading-relaxed text-foreground/70 group-hover:text-primary-foreground/80">
                      {industry.audience}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-foreground group-hover:text-mint">
                      See how it works
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </FadeInSection>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <BookCta className="w-full sm:w-auto" />
          <p className="text-sm text-muted-foreground">Not sure which fits? We&apos;ll work it out with you on the call.</p>
        </div>
      </section>
    </PageWrapper>
  )
}
