import Image from "next/image"
import Link from "next/link"
import { Timer, Lock } from "lucide-react"
import { BookCta } from "@/components/regional/book-cta"
import { BusinessCaseLink } from "@/components/industry/business-case-link"
import { SHARED, type Industry } from "@/lib/industries"
import { ACCENT_BG, splitIntro } from "@/components/industry/industry-utils"

export function IndustryHero({ industry }: { industry: Industry }) {
  const { pain } = splitIntro(industry.intro)

  return (
    <section className={`${ACCENT_BG[industry.accent]} overflow-hidden px-4 pb-12 pt-5 sm:px-6 md:pb-20 md:pt-10`}>
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-foreground/70 sm:text-sm md:mb-10">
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

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8 lg:gap-14">
          <div className="flex flex-col gap-4 sm:gap-5 md:w-[calc(56%-1rem)] lg:w-[calc(54%-1.75rem)]">
            <p className="hero-rise inline-flex w-fit items-center gap-2 rounded-full bg-background/70 px-3 py-1.5 text-xs font-medium text-foreground sm:text-sm">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {industry.shortName}
            </p>
            <h1
              className="hero-rise text-balance font-serif text-[1.85rem] font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-[2.5rem] lg:text-[3.4rem]"
              style={{ animationDelay: "80ms" }}
            >
              {industry.h1}
            </h1>
            <p
              className="hero-rise text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg md:text-base lg:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              {pain}
            </p>
            <div
              className="hero-rise hidden flex-row flex-wrap items-center gap-x-6 gap-y-3 pt-1 md:flex"
              style={{ animationDelay: "240ms" }}
            >
              <BookCta />
              <BusinessCaseLink label={SHARED.businessCaseLabel} />
            </div>
          </div>

          <figure className="hero-rise relative md:w-[calc(44%-1rem)] lg:w-[calc(46%-1.75rem)]" style={{ animationDelay: "200ms" }}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-foreground/10 sm:aspect-[16/9] md:aspect-[4/5]">
              <Image
                src={industry.image.src}
                alt={industry.image.alt}
                fill
                priority
                sizes="(min-width: 768px) 45vw, 100vw"
                className="animate-ken-burns object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-foreground/85 to-transparent" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <span className="text-pretty font-serif text-base font-semibold leading-snug text-primary-foreground sm:text-2xl md:text-lg lg:text-2xl">
                  {industry.image.caption}
                </span>
              </figcaption>
            </div>

            <div
              className="animate-float absolute right-3 top-3 flex items-center gap-2 rounded-2xl bg-background px-3 py-2 shadow-lg sm:right-4 sm:top-4 sm:px-4 sm:py-3 md:-right-3 md:top-5 lg:-right-4 lg:top-6"
              aria-hidden="true"
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-butter sm:size-8">
                <Timer className="size-4 text-foreground" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-serif text-sm font-bold text-foreground">10 min</span>
                <span className="text-[11px] text-muted-foreground sm:text-xs">reset, on shift</span>
              </span>
            </div>
            <div
              className="animate-float-delayed absolute -left-5 top-1/3 hidden items-center gap-2 rounded-2xl bg-background px-4 py-3 shadow-lg lg:flex"
              aria-hidden="true"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-mint">
                <Lock className="size-4 text-foreground" />
              </span>
              <span className="text-xs font-medium text-foreground">Anonymous by design</span>
            </div>
          </figure>

          <div
            className="hero-rise -mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6 md:hidden"
            style={{ animationDelay: "280ms" }}
          >
            <BookCta className="w-full sm:w-auto" />
            <BusinessCaseLink label={SHARED.businessCaseLabel} />
          </div>
        </div>
      </div>
    </section>
  )
}
