import type { Metadata } from "next"
import { PageWrapper } from "@/components/page-wrapper"
import { SharedCTA } from "@/components/shared-cta"
import {
  COST_REASON,
  CheckList,
  Faqs,
  Reasons,
  SETUP_LINE,
  Section,
  SolutionHero,
  Steps,
  ThreeParts,
  TrustList,
} from "@/components/solutions/sections"
import { ProductShowcase, SignalDashboardVisual } from "@/components/solutions/product"

export const metadata: Metadata = {
  title: "Recess Signal: Early Warning for Staff Burnout",
  description:
    "See which teams are struggling before people go off sick or leave. Recess Signal turns anonymous staff check-ins into team trends and next steps.",
  alternates: { canonical: "/solutions/signal" },
}

export default function SignalPage() {
  return (
    <PageWrapper>
      <SolutionHero
        eyebrow="Recess Signal"
        product="signal"
        visual={<SignalDashboardVisual />}
        title="Find out a team is struggling before the resignation letter does"
        intro="Recess Signal turns the anonymous check-ins staff do in Recess Frontline Ally into a simple picture of how each team is doing. It shows where strain is rising and suggests what to do next. It only ever shows teams, never individuals."
        secondary={{ label: "See how the three parts fit together", href: "/solutions#three-parts" }}
        microcopy="20 minutes. No pitch. Tell us how you spot struggling teams now, and we'll tell you honestly whether Recess can help."
      />

      <Section
        title="The problem with how you find out now"
        intro={
          <p>
            Most leaders find out a team was struggling from the exit interview, the sickness absence report or the annual
            staff survey that arrives months late. By then, the people you most wanted to keep have already gone.
          </p>
        }
      />

      <Section
        tone="tint"
        title="How it works"
        intro={<p>Signal comes with Recess Frontline Ally, because it&apos;s built from the check-ins staff do there.</p>}
      >
        <Steps
          product="signal"
          steps={[
            {
              title: "Staff check in",
              body: "Every time someone uses Frontline Ally, they answer a short anonymous check-in about how they're doing.",
            },
            { title: "Signal adds it up", body: "Check-ins are combined by team, so nobody can be identified." },
            {
              title: "You see the picture",
              body: "Which teams are under the most strain, which are recovering, and which are at risk of losing people.",
            },
            {
              title: "You get a next step",
              body: "For example: a team check-in, extra support after a run of hard incidents, or a change to the rota. Recess Foundation means your managers already know how to act on it.",
            },
          ]}
        />
      </Section>

      <ProductShowcase
        product="signal"
        title="A weekly picture you can read in a minute"
        intro="No spreadsheets, no survey reports. Signal shows each team as a simple bar, with what it means and what to do next."
        visual={<SignalDashboardVisual />}
        points={[
          { title: "Team strain at a glance", body: "See which teams are carrying the most this week, and which way it's heading." },
          { title: "A plain-English next step", body: "Each team at risk comes with a suggested action your managers can take that week." },
          { title: "Never individuals", body: "Results are combined by team, and small teams are grouped so nobody can be identified." },
        ]}
      />

      <Section
        tone="tint"
        title="What it looks like in practice"
        intro={
          <p>
            On Monday, a care home manager sees that strain on the night team has been rising for three weeks, after two
            deaths and an assault. Signal doesn&apos;t say who is struggling, only that the team is. She brings the night team
            together, changes the rota for a fortnight and checks in again. Nobody had to quit for anyone to notice.
          </p>
        }
      />

      <Section title="What leaders see">
        <CheckList
          items={[
            "Which teams are under the most strain right now",
            "Teams most at risk of losing people, before it shows up in resignations",
            "How each team is recovering, after incidents and busy periods",
            "Suggested next steps for each team",
            "Trends over months to share with your board, inspectors or funders",
          ]}
        />
      </Section>

      <Section title="Why act now">
        <Reasons
          reasons={[
            COST_REASON,
            {
              title: "Inspectors and boards want evidence.",
              body: "In England, the Care Quality Commission checks whether providers look after staff wellbeing. Signal gives you trends that show what you're doing about it.",
            },
            {
              title: "Early is cheaper.",
              body: "Supporting a team after three hard weeks costs far less than replacing the people who leave after three hard months.",
            },
          ]}
        />
      </Section>

      <Section
        tone="tint"
        title="Built on trust, not monitoring"
        intro={<p>Signal only works if staff trust it, so it&apos;s built to protect them.</p>}
      >
        <TrustList
          items={[
            "Check-ins are anonymous.",
            "Leaders only see combined team results, never individuals.",
            "Nothing in Signal is used for performance management.",
            "Small teams are grouped together so nobody can be identified.",
          ]}
        />
      </Section>

      <Section title="Questions people ask">
        <Faqs
          faqs={[
            { q: "Can managers see what an individual said?", a: "No. Signal only shows combined results for teams." },
            {
              q: "Where does the data come from?",
              a: "The short anonymous check-ins staff complete in Recess Frontline Ally.",
            },
            {
              q: "Can we have Signal without Frontline Ally?",
              a: "No. Signal is built from Frontline Ally check-ins, so they come together.",
            },
            { q: "How long does it take to set up?", a: SETUP_LINE },
          ]}
        />
      </Section>

      <ThreeParts current="signal" />

      <SharedCTA
        title="Stop finding out from the exit interview."
        body="20 minutes. No pitch. Tell us how you spot struggling teams now, and we'll tell you honestly whether Recess can help."
      />
    </PageWrapper>
  )
}
