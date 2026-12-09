import type { Metadata } from "next"
import { PageWrapper } from "@/components/page-wrapper"
import { SharedCTA } from "@/components/shared-cta"
import {
  COST_REASON,
  Faqs,
  LANGUAGES_LINE,
  Reasons,
  SAFETY_LINE,
  Section,
  SolutionHero,
  Steps,
  TrustList,
} from "@/components/solutions/sections"
import {
  FullLoopTimeline,
  SystemDiagram,
  SystemPillars,
  TogetherVisual,
  WhatYouGet,
} from "@/components/solutions/system"

export const metadata: Metadata = {
  title: "The Recess System: Foundation, Frontline Ally and Signal Together",
  description:
    "Training for managers, a 10-minute adaptive reset for staff and early warning for leaders, working as one system. See how the full Recess System works and rolls out.",
  alternates: { canonical: "/solutions" },
}

export default function SolutionsPage() {
  return (
    <PageWrapper>
      <SolutionHero
        eyebrow="THE RECESS SYSTEM™"
        title="One system for frontline teams"
        intro="Recess Foundation, Recess Frontline Ally and Recess Signal are three parts of one system. Staff come down after hard shifts, leaders see which teams are carrying too much, and managers know exactly what to do about it. Our team supports you through rollout."
        secondary={{ label: "Take the team check", href: "https://pulse.withrecess.com", external: true }}
        microcopy="20 minutes. No pitch. Tell us what's happening with your staff, and we'll tell you honestly whether the full system is right for you."
      />

      <SystemDiagram />

      <Section
        title="Three parts, one system"
        intro={<p>Each part does one job well. Together they cover every person, from the staff member to the board.</p>}
      >
        <SystemPillars />
      </Section>

      <Section
        tone="tint"
        title="The full loop"
        intro={<p>This is what happens after every hard shift once all three parts are in place.</p>}
      >
        <FullLoopTimeline />
      </Section>

      <Section
        title="Why all three work better together"
        intro={<p>Each part closes one gap. On its own, it leaves another one open.</p>}
      >
        <TogetherVisual />
      </Section>

      <Section
        tone="tint"
        title="What it looks like in practice"
        intro={
          <>
            <p>
              A care group with six homes rolls out the full system after a hard winter. Managers in every home are trained
              on one shared plan. Staff start using Frontline Ally at the end of hard shifts.
            </p>
            <p className="mt-4">
              Six weeks in, Signal shows the night team at one home is carrying far more than the rest, after two deaths and
              an assault. The manager uses the plan: a team check-in, extra support and a rota change. The group&apos;s
              operations director can now show the board exactly what&apos;s happening across all six homes, and what&apos;s
              being done about it.
            </p>
          </>
        }
      />

      <Section title="How rollout works">
        <Steps
          steps={[
            {
              title: "Weeks 1 to 2: get leaders ready",
              product: "foundation",
              body: "A training day for leaders and managers, and an agreed plan for what happens after hard incidents.",
            },
            {
              title: "Weeks 2 to 4: launch to staff",
              product: "ally",
              body: "We give you everything you need to introduce Recess to staff, including what to say about privacy. Staff start using it between shifts.",
            },
            {
              title: "From week 6: see your first team trends",
              product: "signal",
              body: "Once enough check-ins come in, leaders start seeing team-level results and suggested next steps.",
            },
            {
              title: "Every quarter: review together",
              body: "We look at your trends with you and agree what to adjust.",
            },
          ]}
        />
      </Section>

      <Section tone="tint" title="What you get">
        <WhatYouGet />
      </Section>

      <Section title="Why act now">
        <Reasons
          reasons={[
            COST_REASON,
            {
              title: "The rules expect a plan, not just a policy.",
              body: "UK employers must assess the risk of stress at work and act on it (Health and Safety Executive). In July 2026, NHS Employers published a framework on supporting staff after violence and abuse. US hospitals must follow up and support staff after workplace violence (the Joint Commission).",
            },
            {
              title: "Everything you need to show inspectors.",
              body: "A plan, staff support and trends that prove it's working, all in one place.",
            },
          ]}
        />
      </Section>

      <Section tone="tint" title="Built for trust">
        <TrustList
          items={[
            "Check-ins are anonymous. Leaders see combined team results, never individuals.",
            "Nothing in Recess is used for performance management.",
            SAFETY_LINE,
            LANGUAGES_LINE,
          ]}
        />
      </Section>

      <Section title="Questions people ask">
        <Faqs
          faqs={[
            {
              q: "Should we start with the full system or one part?",
              a: "If you're facing serious incidents, high turnover or an inspection, the full system gets everything in place at once. If you'd rather start small, begin with Recess Foundation and add the rest later.",
            },
            {
              q: "How long does rollout take?",
              a: "Most organisations have all three parts running within six to eight weeks.",
            },
            {
              q: "How is it priced?",
              a: "Per member of staff, per year. We'll give you a clear figure on the call.",
            },
            {
              q: "Can we roll out to one site first?",
              a: "Yes. Many organisations start with one site or service, then expand.",
            },
            {
              q: "What do staff need to do?",
              a: "Use Frontline Ally between shifts when they need it, and answer a 30-second anonymous check-in. That's it.",
            },
          ]}
        />
      </Section>

      <SharedCTA
        title="Get everything in place before the next hard winter."
        body="20 minutes. No pitch. Tell us what's happening with your staff, and we'll tell you honestly whether the full system is right for you."
      />
    </PageWrapper>
  )
}
