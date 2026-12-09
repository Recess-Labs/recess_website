import Image from "next/image"
import { FadeInSection } from "@/components/fade-in-section"
import { BACKERS } from "@/lib/about-content"

export function BackedBy() {
  const isPreview = process.env.NODE_ENV !== "production"
  if (BACKERS.length === 0 && !isPreview) return null

  return (
    <section className="border-t border-border bg-background py-16 lg:py-20" aria-labelledby="backers-title">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 sm:px-6">
        <FadeInSection>
          <h2 id="backers-title" className="font-serif text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Backed by
          </h2>
        </FadeInSection>
        {BACKERS.length > 0 ? (
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {BACKERS.map((b) => {
              const logo = <Image src={b.logo} alt={b.name} width={160} height={48} className="h-10 w-auto object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0" />
              return (
                <li key={b.name}>
                  {b.href ? (
                    <a href={b.href} target="_blank" rel="noopener noreferrer">
                      {logo}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    logo
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="rounded-2xl border-2 border-dashed border-border px-6 py-8 text-center text-sm text-muted-foreground">
            Backer logos go here. Add them in lib/about-content.ts. This note only shows in the preview.
          </p>
        )}
      </div>
    </section>
  )
}
