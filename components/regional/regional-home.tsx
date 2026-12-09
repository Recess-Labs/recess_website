import type { Metadata } from "next"
import { PageWrapper } from "@/components/page-wrapper"
import { StickyCta } from "@/components/regional/sticky-cta"
import { HomeHero } from "@/components/home/home-hero"
import { StillWired } from "@/components/home/still-wired"
import { SoundFamiliar } from "@/components/home/sound-familiar"
import { PatternSection } from "@/components/home/pattern-section"
import { CostSection } from "@/components/home/cost-section"
import { GapTable } from "@/components/home/gap-table"
import { ShiftStory } from "@/components/home/shift-story"
import { SystemSection } from "@/components/home/system-section"
import { SectorList } from "@/components/home/sector-list"
import { BusinessCase, TrustSection, WhyNow } from "@/components/home/why-trust"
import { FaqSection, FinalCta, OrganizationJsonLd, SourcesList } from "@/components/home/closing"
import { getHomeCopy } from "@/lib/home-content"
import { REGIONS, hreflangAlternates, type RegionId } from "@/lib/regions"

export function regionalMetadata(region: RegionId): Metadata {
  const c = getHomeCopy(region)
  return {
    title: { absolute: c.metaTitle },
    description: c.metaDescription,
    alternates: hreflangAlternates(region),
    openGraph: { title: c.metaTitle, description: c.metaDescription, url: REGIONS[region].path, locale: REGIONS[region].locale.replace("-", "_"), type: "website" },
  }
}

export function RegionalHome({ region }: { region: RegionId }) {
  const c = getHomeCopy(region)
  return (
    <PageWrapper>
      <OrganizationJsonLd />
      <div lang={REGIONS[region].locale}>
        <HomeHero copy={c} />
        <StillWired />
        <SoundFamiliar items={c.familiar} />
        <PatternSection events={c.pattern.events} threshold={c.pattern.threshold} />
        <CostSection figures={c.costs} />
        <GapTable copy={c} />
        <ShiftStory story={c.story} />
        <SystemSection />
        <SectorList sectors={c.sectors} />
        <WhyNow reasons={c.whyNow} />
        <TrustSection copy={c} />
        <BusinessCase />
        <FaqSection spelling={c.spelling} />
        <FinalCta extra={c.finalExtra} />
        <SourcesList ids={c.sourcesUsed} />
      </div>
      <StickyCta />
    </PageWrapper>
  )
}
