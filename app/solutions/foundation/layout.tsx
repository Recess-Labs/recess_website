const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Recess Foundation",
  serviceType: "Post-incident support and trauma-informed workplace training for managers",
  url: "https://www.withrecess.com/solutions/foundation",
  description:
    "Recess Foundation trains managers and gives them one shared post-incident support plan, so frontline staff get the same support after a hard incident whoever is on shift.",
  provider: { "@id": "https://www.withrecess.com#organization" },
  areaServed: ["US", "CA", "GB", "IE", "EU", "AU", "NZ"],
}

export default function FoundationLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  )
}
