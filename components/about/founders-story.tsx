import Image from "next/image"
import { FadeInSection } from "@/components/fade-in-section"

const STORIES = [
  {
    name: "Kelz Bethel",
    role: "Cofounder and CEO",
    image: "/images/team/kelz-bethel.png",
    paragraphs: [
      "Kelz trained in psychology, specialising in secondary trauma: what happens to people who absorb other people's pain for a living. Then it happened to her. She started waking up in cold sweats from stories she couldn't put down.",
      "She left psychology for technology, and went on to found three companies and sell one.",
    ],
  },
  {
    name: "Lisanne Fellinger",
    role: "Cofounder and CTO",
    image: "/images/team/lisanne-fellinger.jpg",
    paragraphs: [
      "Lisanne was a published neuroscientist studying treatment-resistant depression. She spent years putting people in brain scanners and sending them home no better off.",
      "That moral injury pushed her out of research and into software engineering, where she built products for Disney and HBO.",
    ],
  },
]

export function FoundersStory() {
  return (
    <section className="bg-lavender py-16 lg:py-28" aria-labelledby="why-title">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6">
        <FadeInSection className="flex max-w-3xl flex-col gap-4">
          <p className="font-serif text-sm font-semibold uppercase tracking-widest text-accent-deep">Why we built Recess</p>
          <h2 id="why-title" className="font-serif text-[clamp(1.75rem,5vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-foreground text-balance">
            We left our fields because of what this work does to people
          </h2>
        </FadeInSection>

        <div className="grid gap-6 md:grid-cols-2">
          {STORIES.map((s, i) => (
            <FadeInSection key={s.name} delay={i * 100}>
              <article className="flex h-full flex-col gap-6 rounded-3xl bg-background p-6 md:p-8">
                <div className="flex items-center gap-4">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-full">
                    <Image src={s.image} alt="" fill sizes="64px" className="object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-serif text-xl font-bold text-foreground">{s.name}</h3>
                    <p className="text-sm text-muted-foreground">{s.role}</p>
                  </div>
                </div>
                {s.paragraphs.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-foreground md:text-lg">
                    {p}
                  </p>
                ))}
              </article>
            </FadeInSection>
          ))}
        </div>

        <FadeInSection delay={200}>
          <p className="max-w-4xl font-serif text-2xl font-medium leading-snug text-foreground text-pretty md:text-3xl">
            Recess is where our two paths meet: the science of what trauma does to the body, and the technology to reach people{" "}
            <span className="text-accent-deep">during the shift, not weeks later.</span>
          </p>
        </FadeInSection>
      </div>
    </section>
  )
}
