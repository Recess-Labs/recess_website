import { FadeInSection } from "@/components/fade-in-section"

export function SoundFamiliar({ items }: { items: string[] }) {
  return (
    <section aria-labelledby="familiar-title" className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
        <FadeInSection>
          <p className="font-serif text-base font-semibold text-accent">Sound familiar?</p>
          <h2 id="familiar-title" className="mt-3 font-serif text-[clamp(1.75rem,7vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground text-balance">
            They hold it together at work. Then they can&apos;t switch off.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-foreground text-pretty">
            Staff call it being <strong className="font-semibold">&ldquo;still wired&rdquo;</strong>: the body stays on alert long after the shift ends. Do
            that shift after shift, and it turns into sleepless nights, short tempers, sick days and resignations.
          </p>
        </FadeInSection>

        <ul className="flex flex-col gap-3">
          {items.map((item, i) => (
            <li key={item}>
              <FadeInSection delay={i * 80}>
                <p
                  className={`rounded-3xl p-6 font-serif text-lg font-medium leading-snug text-foreground md:p-8 md:text-xl ${
                    i === items.length - 1 ? "bg-foreground text-primary-foreground" : "bg-secondary"
                  }`}
                >
                  {item}
                </p>
              </FadeInSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
