import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageWrapper } from "@/components/page-wrapper"
import { SharedCTA } from "@/components/shared-cta"
import {
  COST_REASON,
  Faqs,
  Reasons,
  Section,
  ShiftTimeline,
  SolutionHero,
  TrustList,
  WAIT_REASON,
} from "@/components/solutions/sections"
import { PRODUCTS, ProductBadge, SystemLoopVisual, type ProductKey } from "@/components/solutions/product"
import { StartPath } from "@/components/solutions/how-it-works"

export const metadata: Metadata = {
  title: "How Recess Supports Frontline Staff After Hard Shifts",
  description:
    "Recess helps frontline staff come down after hard shifts and shows leaders which teams are struggling before people leave. See how it works.",
  alternates: { canonical: "/how-recess-works" },
}

const parts: { key: ProductKey; name: string; href: string; line: string; who: string; fixes: string; start: string }[] = [
  {
    key: "foundation",
    name: "Recess Foundation",
    href: "/solutions/foundation",
    line: "Training and a clear plan for managers",
    who: "Leaders and managers",
    fixes: "Every manager responds differently after hard incidents",
    start: "First step, no app needed",
  },
  {
    key: "ally",
    name: "Recess Frontline Ally",
    href: "/solutions/frontline-ally",
    line: "A 10-minute reset for staff between shifts",
    who: "Frontline staff",
    fixes: "Staff take hard shifts home with nothing to help them come down",
    start: "After Foundation",
  },
  {
    key: "signal",
    name: "Recess Signal",
    href: "/solutions/signal",
    line: "An early warning for leaders",
    who: "Leaders",
    fixes: "You find out a team is struggling when people leave",
    start: "Comes with Frontline Ally",
  },
]

export default function SolutionsPage() {
  return (
    <PageWrapper>
      <SolutionHero
        eyebrow="How Recess works"
        title="Your staff carry other people's worst days home. Recess helps them put it down."
        intro="Recess, emotional infrastructure for frontline workers, helps staff come down after hard shifts, and shows leaders which teams are carrying too much, before people go off sick or leave."
        secondary={{ label: "See the three parts", href: "#three-parts" }}
        visual={<SystemLoopVisual />}
      />

      <Section
        title="The problem nobody has a system for"
        intro={
          <>
            <p>
              Care workers, nurses, social workers, teachers, police officers and paramedics deal with death, violence and
              other people&apos;s crises as part of the job. Most organisations have training and a counselling phone line.
              Almost none have a way to help staff come down at the end of a hard shift, or a way to see which teams are
              struggling until someone hands in their notice.
            </p>
            <p>
              So the strain builds. It shows up as poor sleep, short tempers, sick days and resignations, usually from your
              best people.
            </p>
          </>
        }
      />

      <Section tone="tint" eyebrow="One real shift" title="What Recess looks like on a real shift">
        <ShiftTimeline
          moments={[
            { time: "3:40pm", text: "A resident dies on Priya's shift. There's no time to stop, so she carries on." },
            {
              time: "7:30pm",
              product: "ally",
              text: "Shift over. Before she drives home, Priya opens Recess. A 30-second anonymous check-in asks how she's doing.",
            },
            {
              time: "7:31pm",
              product: "ally",
              text: "Recess builds a 10-minute session around her, using her body's signals and her check-in answers, and adds it to her personal recovery plan. Guided eye movements, sounds and taps calm her body. The techniques come from EMDR, a trauma therapy recommended by the World Health Organization. She doesn't have to talk about what happened.",
            },
            { time: "7:42pm", text: "She drives home calmer, with something left for her family." },
            {
              time: "Monday",
              product: "signal",
              text: "Her manager sees that strain on Priya's team has been rising for three weeks. It doesn't show who, only the team. Recess suggests a next step.",
            },
            {
              time: "Monday afternoon",
              product: "foundation",
              text: "The manager already has a plan for this: a team check-in, and a change to the rota. Nobody had to quit for anyone to notice.",
            },
          ]}
        />
      </Section>

      <Section id="three-parts" title="Three parts that work together">
        <ul className="grid gap-4 lg:grid-cols-3">
          {parts.map((p) => (
            <li key={p.name} className="flex flex-col gap-5 overflow-hidden rounded-2xl border border-border/60 bg-background">
              <div className={`${PRODUCTS[p.key].tint} px-6 py-5`}>
                <h3>
                  <ProductBadge product={p.key} />
                </h3>
              </div>
              <div className="flex flex-col gap-1.5 px-6">
                <p className="leading-relaxed text-foreground">{p.line}</p>
              </div>
              <dl className="mx-6 flex flex-col gap-3 border-t border-border/60 pt-4 text-sm">
                <div className="flex flex-col gap-0.5">
                  <dt className="font-serif font-semibold text-accent">Who uses it</dt>
                  <dd className="leading-relaxed text-muted-foreground">{p.who}</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="font-serif font-semibold text-accent">What it fixes</dt>
                  <dd className="leading-relaxed text-muted-foreground">{p.fixes}</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="font-serif font-semibold text-accent">How to start</dt>
                  <dd className="leading-relaxed text-muted-foreground">{p.start}</dd>
                </div>
              </dl>
              <Link
                href={p.href}
                className="mx-6 mb-6 mt-auto inline-flex items-center gap-1.5 font-serif font-semibold text-foreground underline-offset-4 hover:underline"
              >
                About {p.name.replace("Recess ", "")}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link
            href="/solutions/implementation"
            className="inline-flex items-center gap-1.5 font-serif font-semibold text-foreground underline-offset-4 hover:underline"
          >
            Want all three from day one? See the full Recess system
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </p>
      </Section>

      <Section
        tone="tint"
        title="How organisations start"
        intro={<p>Three steps. Each one builds on the last, so you can start small this month.</p>}
      >
        <StartPath
          steps={[
            {
              product: "foundation",
              title: "Give managers a clear plan",
              body: "Train your leaders and agree what happens after hard incidents. No app rollout needed.",
              when: "Start here",
            },
            {
              product: "ally",
              title: "Give staff a 10-minute reset",
              body: "Every member of staff gets a session built around them, between shifts.",
              when: "Next, after Foundation",
            },
            {
              product: "signal",
              title: "See which teams need help",
              body: "Switch on team trends from the anonymous check-ins staff already do in Frontline Ally.",
              when: "Comes with Frontline Ally",
            },
          ]}
        />
      </Section>

      <Section title="Why act now">
        <Reasons
          reasons={[
            COST_REASON,
            {
              title: "The rules now expect it.",
              body: "UK employers must assess the risk of stress at work and act on it (Health and Safety Executive). US hospitals must follow up and support staff after workplace violence (the Joint Commission, which accredits many US hospitals).",
            },
            WAIT_REASON,
            {
              title: "Starting is easy.",
              body: "Foundation needs no app rollout, so you can start with your managers this month.",
            },
          ]}
        />
      </Section>

      <Section tone="tint" title="Built for trust">
        <TrustList
          items={[
            "Check-ins are anonymous. Managers see overall team trends, never who used Recess or what anyone shared.",
            "Nothing in Recess is used for performance management.",
            "If a session brings something up, it stops and the person is taken straight to an emergency helpline and other support.",
          ]}
        />
      </Section>

      <Section title="Questions people ask">
        <Faqs
          faqs={[
            {
              q: "What is Recess, in one sentence?",
              a: "Recess helps frontline staff come down after hard shifts, and shows leaders which teams are carrying too much, before people go off sick or leave.",
            },
            {
              q: "Is it therapy?",
              a: "No. It's practical support between shifts, built on techniques from EMDR, a recognised trauma therapy. It works alongside counselling and peer support.",
            },
            {
              q: "Do we have to buy everything at once?",
              a: "No. Most organisations start with Foundation, then add Frontline Ally and Signal.",
            },
            {
              q: "Who is it for?",
              a: "Care homes, hospitals, mental health services, social work, schools, emergency services, prisons and probation, and humanitarian teams.",
            },
          ]}
        />
      </Section>

      <SharedCTA />
    </PageWrapper>
  )
}
