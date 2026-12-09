import type { Metadata } from "next"
import { PageWrapper } from "@/components/page-wrapper"
import { SharedCTA } from "@/components/shared-cta"
import {
  COST_REASON,
  CheckList,
  ComparisonRows,
  Faqs,
  LANGUAGES_LINE,
  Reasons,
  SAFETY_LINE,
  Section,
  SolutionHero,
  Steps,
  TrustList,
} from "@/components/solutions/sections"
import { SystemLoopVisual } from "@/components/solutions/product"

export const metadata: Metadata = {
  title: "The Full Recess System: Staff Support From Day One",
  description:
    "Training for managers, a 10-minute reset for staff and early warning for leaders, rolled out together. See how the full Recess system works.",
  alternates: { canonical: "/solutions/implementation" },
}

export default function ImplementationPage() {
  return (
    <PageWrapper>
      <SolutionHero
        eyebrow="The full Recess system"
        title="Notice it, support it, act on it"
        intro="Some organisations start with one part of Recess. Others want the whole thing from day one, usually after a run of serious incidents, before an inspection, or when they're losing too many good people. The full Recess system brings all three parts together, with our team supporting you through rollout."
        microcopy="20 minutes. No pitch. Tell us what's happening with your staff, and we'll tell you honestly whether the full system is right for you."
        visual={<SystemLoopVisual />}
      />

      <Section
        title="Why all three work better together"
        intro={<p>Each part fixes one gap. On its own, each one leaves another gap open.</p>}
      >
        <div className="flex flex-col gap-6">
          <ComparisonRows
            leftLabel="If you only have..."
            rightLabel="What's missing"
            highlightLast
            rows={[
              [
                "Recess Foundation (a plan for managers)",
                "Managers know what to do, but staff still go home after hard shifts with nothing to help them come down, and you can't see which teams need the plan most.",
              ],
              [
                "Recess Frontline Ally + Signal (staff reset and early warning)",
                "Staff come down and you can see which teams are struggling, but managers respond differently when you act on it.",
              ],
              [
                "All three",
                "Staff come down after every hard shift. You see which teams are carrying too much. Your managers know exactly what to do about it.",
              ],
            ]}
          />
          <div className="flex flex-col gap-3 rounded-2xl bg-foreground p-6 text-background md:p-8">
            <p className="font-serif text-sm font-semibold text-lilac">The full loop</p>
            <ol className="flex flex-col gap-2 text-pretty leading-relaxed md:flex-row md:flex-wrap md:items-center md:gap-x-3">
              {[
                "Frontline Ally helps staff come down between shifts",
                "Their anonymous check-ins feed Signal",
                "Signal shows you which teams are struggling",
                "Foundation means your managers know how to respond",
                "Staff feel the difference",
              ].map((step, i, arr) => (
                <li key={step} className="flex items-center gap-3">
                  <span>{step}</span>
                  {i < arr.length - 1 ? (
                    <span className="text-lilac" aria-hidden="true">
                      {"→"}
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section
        tone="tint"
        title="What it looks like in practice"
        intro={
          <p>
            A care group with six homes rolls out the full system after a hard winter. Managers in every home are trained on
            one shared plan. Staff start using Frontline Ally at the end of hard shifts. Six weeks in, Signal shows the night
            team at one home is carrying far more than the rest, after two deaths and an assault. The manager uses the plan:
            a team check-in, extra support and a rota change. The group&apos;s operations director can now show the board
            exactly what&apos;s happening across all six homes, and what&apos;s being done about it.
          </p>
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
        <CheckList
          items={[
            "All three parts of Recess for every member of staff you choose to include",
            "A named contact on our team through rollout and beyond",
            "A ready-made launch pack for staff, with clear wording on privacy and how the data is used",
            "A briefing pack for unions and staff representatives",
            "Regular reports you can share with your board, inspectors or funders",
          ]}
        />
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
