const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Recess Signal",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://www.withrecess.com/solutions/signal",
  description:
    "Recess Signal shows leaders anonymous, team-level trends in staff strain after trauma exposure, with a suggested next step, so they can act before it becomes sick leave or resignations. Individual answers are never shown.",
  audience: { "@type": "Audience", audienceType: "Frontline managers, HR, wellbeing and operations leaders" },
  publisher: { "@id": "https://www.withrecess.com#organization" },
}

export default function SignalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
