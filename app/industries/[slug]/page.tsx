import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { cookies, headers } from "next/headers"
import { GEO_COOKIE, REGION_COOKIE, isRegionId, regionForCountry } from "@/lib/regions"
import { IndustryPage } from "@/components/industry/industry-page"
import { INDUSTRIES, SITE_URL, getIndustry, type Industry } from "@/lib/industries"

export const dynamicParams = false

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const industry = getIndustry(slug)
  if (!industry) return {}
  const url = `/industries/${industry.slug}`
  return {
    title: { absolute: industry.seo.title },
    description: industry.seo.description,
    keywords: [industry.seo.primary, ...industry.seo.secondary],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: "Recess",
      title: industry.seo.title,
      description: industry.seo.description,
      images: [{ url: industry.image.src, alt: industry.image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: industry.seo.title,
      description: industry.seo.description,
      images: [industry.image.src],
    },
  }
}

function structuredData(industry: Industry) {
  const url = `${SITE_URL}/industries/${industry.slug}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: industry.seo.title,
        description: industry.seo.description,
        inLanguage: "en",
        about: industry.seo.primary,
        primaryImageOfPage: `${SITE_URL}${industry.image.src}`,
        breadcrumb: { "@id": `${url}#breadcrumb` },
        isPartOf: { "@type": "WebSite", name: "Recess", url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Industries", item: `${SITE_URL}/industries` },
          { "@type": "ListItem", position: 3, name: industry.name, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Recess for ${industry.name}`,
        serviceType: industry.seo.primary,
        description: industry.intro,
        audience: { "@type": "Audience", audienceType: industry.audience },
        areaServed: "Worldwide",
        provider: { "@type": "Organization", name: "Recess", url: SITE_URL },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: industry.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  }
}

async function getTerritory(): Promise<"us" | "uk"> {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()])
  const pref = cookieStore.get(REGION_COOKIE)?.value
  const region = isRegionId(pref)
    ? pref
    : regionForCountry(cookieStore.get(GEO_COOKIE)?.value ?? headerStore.get("x-vercel-ip-country"))
  return region === "uk" ? "uk" : "us"
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const industry = getIndustry(slug)
  if (!industry) notFound()
  const territory = await getTerritory()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(industry)).replace(/</g, "\\u003c") }}
      />
      <IndustryPage industry={industry} territory={territory} />
    </>
  )
}
