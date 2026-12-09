import type { Metadata } from "next"
import { PageWrapper } from "@/components/page-wrapper"
import { SharedCTA } from "@/components/shared-cta"
import { CheckList, Faqs, Reasons, Section, SolutionHero, ThreeParts } from "@/components/solutions/sections"
import { FoundationPlanVisual } from "@/components/solutions/product"

export const metadata: Metadata = {
  title: "Trauma-Informed Workplace Training for Managers",
  description:
    "Recess Foundation trains your leaders and gives them a clear plan for supporting staff after hard incidents. No app rollout needed to start.",
  alternates: { canonical: "/solutions/foundation" },
}

export default function FoundationPage() {
  return (
    <PageWrapper>
      <SolutionHero
        eyebrow="Recess Foundation"
        product="foundation"
        visual={<FoundationPlanVisual />}
        title="When something terrible happens at work, do your managers know exactly what to do?"
        intro="Recess Foundation trains your leaders and gives them a clear, step-by-step plan for supporting staff after hard incidents. That way every member of staff gets the same support, whoever is on shift. It's the first step with Recess, and it needs no app rollout."
        secondary={{ label: "See how the three parts fit together", href: "/solutions#three-parts" }}
        microcopy="20 minutes. No pitch. Tell us how you support staff after hard incidents now, and we'll tell you honestly whether Recess can help."
      />

      <Section
        title="The gap Foundation fills"
        intro={
          <p>
            After an assault, a death or a child protection case that goes badly, staff need the same thing: someone to
            notice, check in and follow up. In most organisations, whether that happens depends on which manager is on
            shift. One sends the team for a break. Another says &ldquo;that&apos;s the job&rdquo;. Your policy says
            you&apos;re trauma-informed. Your staff can&apos;t tell.
          </p>
        }
      />

      <Section tone="tint" title="What it looks like in practice">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-background p-6">
            <h3 className="font-serif text-lg font-bold text-muted-foreground">Before Foundation</h3>
            <p className="leading-relaxed text-muted-foreground">
              A nurse is punched by a patient&apos;s relative. Her manager files the incident form. Nobody checks on her the
              next day. Three weeks later she&apos;s off sick.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl bg-lilac p-6">
            <h3 className="font-serif text-lg font-bold text-foreground">With Foundation</h3>
            <p className="leading-relaxed text-foreground">
              The manager follows the plan. A check-in that shift, a follow-up two days later, and a clear route to more help
              if she needs it. She knows she&apos;s supported, and the manager knows they&apos;ve done the right thing.
            </p>
          </div>
        </div>
      </Section>

      <Section title="What's included">
        <CheckList
          items={[
            "Training for leaders on how repeated trauma affects staff, and what actually helps",
            "Workshops for teams, so everyone shares the same language for hard days",
            "A step-by-step plan for after hard incidents: who checks in, when, and what to offer",
            "A clear route for when someone needs more help, so managers know where to send people",
            "Fitting it into what you already have: your policies, incident process and supervision",
          ]}
        />
      </Section>

      <Section tone="tint" title="Why start now">
        <Reasons
          reasons={[
            {
              title: "The rules expect a plan, not just a policy.",
              body: "UK employers must assess the risk of stress at work and act on it (Health and Safety Executive). In July 2026, NHS Employers published a framework on supporting staff after violence and abuse. US hospitals must follow up and support staff after workplace violence (the Joint Commission).",
            },
            {
              title: "Every unsupported incident costs you.",
              body: "Losing one care worker costs a UK provider more than £8,000 (Joseph Rowntree Foundation, 2026), and a bedside nurse costs a US hospital about $60,090 (NSI Nursing Solutions, 2026).",
            },
            {
              title: "It's the easiest place to start.",
              body: "No app, no rollout. Just your leaders and a plan.",
            },
          ]}
        />
      </Section>

      <Section
        title="What comes next"
        intro={
          <p>
            Once your managers have the plan, add Recess Frontline Ally to give every member of staff a 10-minute reset
            between shifts. Recess Signal then shows managers which teams need the plan most.
          </p>
        }
      />

      <Section tone="tint" title="Questions people ask">
        <Faqs
          faqs={[
            {
              q: "What does trauma-informed mean for staff?",
              a: "It means recognising that staff are affected by the trauma they see at work, and building support into how the organisation runs, so nobody is left to cope alone.",
            },
            { q: "Do we need the app to start?", a: "No. Foundation works on its own, with no app rollout." },
            { q: "Does it replace our existing policies?", a: "No. It fits into them and makes them work in practice." },
          ]}
        />
      </Section>

      <ThreeParts current="foundation" />

      <SharedCTA
        title="Your staff deserve the same support, whoever is on shift."
        body="20 minutes. No pitch. Tell us how you support staff after hard incidents now, and we'll tell you honestly whether Recess can help."
      />
    </PageWrapper>
  )
}
