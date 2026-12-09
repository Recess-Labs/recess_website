const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Recess Frontline Ally",
  applicationCategory: "HealthApplication",
  operatingSystem: "iOS, Android, Web",
  url: "https://www.withrecess.com/solutions/frontline-ally",
  description:
    "Frontline Ally gives frontline staff a 30-second anonymous end-of-shift check-in, then a precision session of about 10 minutes that adapts to their current state, using bilateral stimulation techniques drawn from EMDR.",
  audience: { "@type": "Audience", audienceType: "Nurses, care staff, teachers, social workers, police, fire and EMS teams" },
  publisher: { "@id": "https://www.withrecess.com#organization" },
}

export default function FrontlineAllyLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
