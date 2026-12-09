import type { Metadata } from "next"
import Link from "next/link"
import { PageWrapper } from "@/components/page-wrapper"
import { SharedCTA } from "@/components/shared-cta"
import {
  Faqs,
  LANGUAGES_LINE,
  SAFETY_LINE,
  SETUP_LINE,
  Section,
  SolutionHero,
  Steps,
  ThreeParts,
  TrustList,
} from "@/components/solutions/sections"
import { AllyPhoneVisual, ProductShowcase } from "@/components/solutions/product"
import { BeforeAfter } from "@/components/solutions/how-it-works"

export const metadata: Metadata = {
  title: "Frontline Ally: A 10-Minute Reset Between Shifts",
  description:
    "A 10-minute guided reset that helps frontline staff come down after hard shifts, using techniques from EMDR. No talking it through.",
  alternates: { canonical: "/solutions/frontline-ally" },
}

export default function FrontlineAllyPage() {
  return (
    <PageWrapper>
      <SolutionHero
        eyebrow="Recess Frontline Ally"
        product="ally"
        title="Ten minutes to come down before you go home"
        intro="Recess Frontline Ally is a 10-minute guided reset that staff use between shifts. A quick, anonymous check-in, then a session of guided eye movements, sounds and taps that calms the body. The techniques come from EMDR, a trauma therapy recommended by the World Health Organization. Nobody has to talk about what happened."
        secondary={{ label: "How it all fits together", href: "/how-recess-works#three-parts" }}
        microcopy="20 minutes. No pitch. Tell us what your staff deal with, and we'll tell you honestly whether Recess can help."
      />

      <Section
        title="Why staff need it"
        intro={
          <>
            <p>
              After a hard shift, the body stays on alert. The heart races on the drive home, sleep won&apos;t come, and small
              things set people off. Staff call it &ldquo;still wired&rdquo;. Do that shift after shift and it builds up into
              sick days, burnout and resignations.
            </p>
            <p>
              Training helps people understand stress. A counselling phone line helps once someone is ready to call. Neither
              helps the body come down at 7:30pm after a resident has died. Frontline Ally does.
            </p>
          </>
        }
      />

      <Section tone="tint" title="How it works">
        <Steps
          product="ally"
          steps={[
            {
              title: "End of shift: check in",
              body: "Staff answer a few quick questions about how they're doing right now. It takes about 30 seconds and it's anonymous.",
            },
            {
              title: "A session built for them",
              body: "Recess builds a full session and an ongoing plan around that person. It adapts to their body's signals, like heart rate, and to what they share in each check-in. No two people get the same session, and it changes as they recover.",
            },
            {
              title: "Reset in 10 minutes",
              body: "Guided eye movements, sounds and taps help the body calm down. Use it in the staff room or the car, before the drive home.",
            },
            { title: "See it add up", body: "Staff can see how they're recovering over time." },
          ]}
        />
      </Section>

      <ProductShowcase
        product="ally"
        title="What staff see on their phone"
        intro="Frontline Ally is designed to be used tired, in a car park, at the end of a long shift. Big buttons, no typing, no talking."
        visual={<AllyPhoneVisual />}
        points={[
          { title: "Tap to check in", body: "A few quick questions about how they feel right now. About 30 seconds, and anonymous." },
          {
            title: "Get a session made for them",
            body: "The session adapts to their body and mind: their body's signals, their check-in answers and how they've responded before.",
          },
          { title: "Follow the session", body: "Eyes follow a moving dot, headphones play sounds that move side to side, or hands tap left and right." },
          { title: "Watch the plan adapt", body: "A simple weekly chart shows how they're recovering, and their plan adjusts as they do." },
        ]}
      />

      <Section
        tone="tint"
        title="Why eye movements, sounds and taps?"
        intro={
          <>
            <p>
              They&apos;re a form of bilateral stimulation: something that moves from side to side, like eyes following a dot
              or sounds moving between the left and right ear. Bilateral stimulation is a core part of EMDR, a trauma therapy
              recommended by the World Health Organization and the UK&apos;s National Institute for Health and Care
              Excellence.
            </p>
            <p>
              Recess uses these techniques in short, guided sessions for the strain of everyday frontline work. It isn&apos;t
              EMDR therapy.{" "}
              <Link href="/science" className="font-semibold text-foreground underline underline-offset-4">
                Read the science
              </Link>
            </p>
          </>
        }
      />

      <Section title="What changes">
        <BeforeAfter
          without={[
            "Every hard shift adds to the last one",
            "Still wired on the drive home",
            "Short tempers and poor sleep",
            "Strain shows up as sick days",
          ]}
          withAlly={[
            "Staff come down before the next shift",
            "A calmer body before they leave",
            "One less thing carried home",
            "Strain dealt with at the end of each shift",
          ]}
        />
      </Section>

      <Section
        tone="tint"
        title="Why act now"
        intro={
          <p>
            Every shift without a way to come down adds to the build-up. It&apos;s far easier to help someone after one hard
            week than after a hard year. Losing one care worker costs a UK provider more than £8,000 (Joseph Rowntree
            Foundation, 2026), and a bedside nurse costs a US hospital about $60,090 (NSI Nursing Solutions, 2026).
          </p>
        }
      />

      <Section title="Private and safe">
        <TrustList
          items={[
            "Check-ins are anonymous. Managers see overall team trends, never who used it or what anyone shared.",
            "Nothing is used for performance management.",
            SAFETY_LINE,
            LANGUAGES_LINE,
          ]}
        />
      </Section>

      <Section tone="tint" title="Questions people ask">
        <Faqs
          faqs={[
            {
              q: "Is this EMDR therapy?",
              a: "No. It uses techniques from EMDR in short, self-guided sessions. It doesn't replace therapy, and it points people to more help when they need it.",
            },
            {
              q: "Do staff have to talk about what happened?",
              a: "No. The sessions work on the body. Nobody has to explain anything.",
            },
            { q: "When do staff use it?", a: "Between shifts, usually at the end of a hard shift before they go home." },
            { q: "How long does it take to set up?", a: SETUP_LINE },
          ]}
        />
      </Section>

      <ThreeParts current="ally" />

      <SharedCTA
        title="Give your staff ten minutes to put it down."
        body="20 minutes. No pitch. Tell us what your staff deal with, and we'll tell you honestly whether Recess can help."
      />
    </PageWrapper>
  )
}
