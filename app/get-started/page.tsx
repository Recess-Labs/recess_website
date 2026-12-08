import type { Metadata } from "next"
import { PageWrapper } from "@/components/page-wrapper"
import { FadeInSection } from "@/components/fade-in-section"
import { SchedulerCard } from "@/components/get-started/scheduler-card"
import { CallDetails } from "@/components/get-started/call-details"
import { GetStartedFaq } from "@/components/get-started/get-started-faq"
import { NotReadyCta } from "@/components/get-started/not-ready-cta"

export const metadata: Metadata = {
  title: "Talk to our team",
  description:
    "Tell us what's happening with your staff. We'll tell you honestly whether Recess can help. 20 minutes. No pitch. No obligation.",
}

const reassurance = ["20 minutes", "No pitch", "No obligation"]

export default function GetStartedPage() {
  return (
    <PageWrapper>
      <section className="pt-12 pb-16 md:pt-20 lg:pt-24 lg:pb-24" style={{ backgroundColor: "#FDF0ED" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <FadeInSection>
            <header className="flex max-w-3xl flex-col gap-4">
              <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-5xl">
                Talk to our team
              </h1>
              <p className="text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
                {"Tell us what's happening with your staff. We'll tell you honestly whether Recess can help."}
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="About the call">
                {reassurance.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border/60 bg-background px-3 py-1 text-sm font-medium text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </header>
          </FadeInSection>

          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-12 md:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-16">
            <div className="lg:order-2 lg:sticky lg:top-28">
              <SchedulerCard />
            </div>
            <div className="lg:order-1">
              <CallDetails />
            </div>
          </div>
        </div>
      </section>

      <GetStartedFaq />
      <NotReadyCta />
    </PageWrapper>
  )
}
