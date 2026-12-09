import type { Metadata } from "next"
import { PageWrapper } from "@/components/page-wrapper"
import { FadeInSection } from "@/components/fade-in-section"
import { SchedulerCard } from "@/components/get-started/scheduler-card"
import { TeamContacts } from "@/components/get-started/team-contacts"
import { CallDetails } from "@/components/get-started/call-details"
import { GetStartedFaq } from "@/components/get-started/get-started-faq"
import { NotReadyCta } from "@/components/get-started/not-ready-cta"

export const metadata: Metadata = {
  title: "Book a Demo: Frontline Staff Wellbeing Platform",
  description:
    "Tell us what's happening with your staff. We'll tell you honestly whether Recess can help. A 20-minute conversation with one of our team.",
  alternates: { canonical: "/get-started" },
}

export default function GetStartedPage() {
  return (
    <PageWrapper>
      <section className="pt-10 pb-12 md:pt-16 lg:pt-20 lg:pb-16" style={{ backgroundColor: "#FDF0ED" }}>
        <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 sm:px-6 md:gap-10">
          <FadeInSection>
            <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="font-serif text-sm font-semibold text-muted-foreground">Talk to our team</p>
                <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-foreground text-balance md:text-6xl">
                  {"Let's talk about your team."}
                </h1>
                <p className="text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
                  {
                    "Tell us what's happening with your staff. We'll tell you honestly whether Recess can help, and if we can't, we'll say so."
                  }
                </p>
              </div>
              <TeamContacts />
            </header>
          </FadeInSection>

          <SchedulerCard />
        </div>
      </section>

      <CallDetails />
      <GetStartedFaq />
      <NotReadyCta />
    </PageWrapper>
  )
}
