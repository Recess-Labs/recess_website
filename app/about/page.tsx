import type { Metadata } from "next"
import { PageWrapper } from "@/components/page-wrapper"
import { SharedCTA } from "@/components/shared-cta"
import { AboutHero } from "@/components/about/about-hero"
import { FoundersStory } from "@/components/about/founders-story"
import { ChangeSteps } from "@/components/about/change-steps"
import { ImpactGoals } from "@/components/about/impact-goals"
import { ScienceBasis } from "@/components/about/science-basis"
import { TeamSection } from "@/components/about/team-section"
import { BackedBy } from "@/components/about/backed-by"
import { ADVISORS, LEADERSHIP, WHAT_IS_RECESS } from "@/lib/about-content"
import { SITE_URL } from "@/lib/blog"

export const metadata: Metadata = {
  title: { absolute: "About Recess: Emotional Infrastructure for Frontline Workers" },
  description:
    "Recess is emotional infrastructure for frontline workers. Our mission: support 1 million nurses, care staff, teachers and first responders by 2030.",
  alternates: { canonical: "/about" },
}

function AboutJsonLd() {
  const person = (p: { name: string; role: string; image: string }, jobTitle = p.role) => ({
    "@type": "Person",
    name: p.name,
    jobTitle,
    image: `${SITE_URL}${p.image}`,
  })

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: "About Recess: Emotional Infrastructure for Frontline Workers",
        isPartOf: { "@id": `${SITE_URL}#website` },
        mainEntity: { "@id": `${SITE_URL}#organization` },
        inLanguage: "en",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}#organization`,
        name: "Recess",
        legalName: "Recess Labs",
        alternateName: ["Recess Labs", "withrecess"],
        url: SITE_URL,
        logo: `${SITE_URL}/images/recess-logo-colour.png`,
        description: WHAT_IS_RECESS,
        slogan: "Support for the people who carry everyone else through crisis.",
        founder: LEADERSHIP.slice(0, 2).map((p) => person(p)),
        employee: LEADERSHIP.map((p) => person(p)),
        member: ADVISORS.map((p) => ({
          "@type": "OrganizationRole",
          roleName: "Advisory Board",
          member: person(p),
        })),
        knowsAbout: [
          "Secondary traumatic stress",
          "Vicarious trauma",
          "Compassion fatigue",
          "Post-incident support",
          "Trauma-informed workplace",
          "Psychosocial risk",
          "Bilateral stimulation",
          "Heart rate variability",
          "Adaptive Information Processing",
        ],
        audience: {
          "@type": "Audience",
          audienceType: "Healthcare systems, care providers, schools and public safety agencies",
        },
        sameAs: [
          "https://www.linkedin.com/company/withrecess",
          "https://www.crunchbase.com/organization/recess-labs",
          "https://open.spotify.com/show/2JDOlLsdj2PBoUjACmO7Wc",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        name: "Recess",
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}#organization` },
        inLanguage: "en",
      },
    ],
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export default function AboutPage() {
  return (
    <PageWrapper>
      <AboutJsonLd />
      <AboutHero />
      <FoundersStory />
      <ChangeSteps />
      <ImpactGoals />
      <ScienceBasis />
      <TeamSection />
      <BackedBy />
      <SharedCTA
        title="If your staff face other people's worst days as part of the job, let's talk."
        body="20 minutes. No pitch. We'll tell you honestly whether Recess can help."
      />
    </PageWrapper>
  )
}
