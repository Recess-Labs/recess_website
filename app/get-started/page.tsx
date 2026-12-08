import type { Metadata } from "next"
import Link from "next/link"
import { PageWrapper } from "@/components/page-wrapper"
import { FadeInSection } from "@/components/fade-in-section"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Get Started",
  description: "Talk to our team. 20 minutes, no pitch. Tell us what's happening with your staff, and we'll tell you honestly whether Recess can help.",
}

const benefits = [
  {
    step: "1",
    title: "Where Trauma Exposure Is Creating Hidden Risk",
    desc: "How repeated exposure translates into turnover, extended leave, and operational strain, and what signals to look for.",
  },
  {
    step: "2",
    title: "How Recess Detects and Reduces Trauma Load",
    desc: "A walkthrough of our Trauma-Informed Workforce System, Frontline Ally App, and Emotional Operating Dashboard.",
  },
  {
    step: "3",
    title: "What Implementation Looks Like Inside Your Institution",
    desc: "Deployment timeline, data privacy, leadership visibility, and measurable outcomes.",
  },
]

const roles = [
  "Clinical Directors",
  "HR & Workforce Leaders",
  "Superintendents & Education Executives",
  "Chiefs, Command Staff & Public Safety Leaders",
  "Behavioral Health & Senior Living Executives",
]

export default function GetStartedPage() {
  return (
    <PageWrapper>
      <section className="py-20 lg:py-28" style={{ backgroundColor: "#FDF0ED" }}>
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-2 gap-16 items-start">
            <FadeInSection>
              <div>
                <p className="text-accent font-serif font-semibold text-sm uppercase tracking-widest mb-4">Connect with Recess</p>
                <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground tracking-tight text-balance leading-tight">
                  See How Recess Stabilizes Trauma-Exposed Teams
                </h1>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Recess helps trauma-exposed organizations detect risk early and stabilize teams before it leads to turnover, leave, or operational disruption. In this 20-minute call, you&#39;ll see how our system works, and whether it fits your workforce.
                </p>

                <h3 className="font-serif text-lg font-bold text-foreground mt-10 mb-6">
                  In Your First 20 Minutes, You&#39;ll Learn:
                </h3>
                <div className="space-y-4">
                  {benefits.map((b) => (
                    <div key={b.step} className="flex items-start gap-4 bg-secondary rounded-xl p-5 border border-border/40">
                      <span className="w-8 h-8 rounded-full bg-foreground text-primary-foreground font-serif font-bold text-sm flex items-center justify-center shrink-0">
                        {b.step}
                      </span>
                      <div>
                        <p className="font-serif font-semibold text-foreground text-sm">{b.title}</p>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{b.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10">
                  <h3 className="font-serif text-lg font-bold text-foreground mb-4">Who This Is For</h3>
                  <div className="flex flex-wrap gap-2">
                    {roles.map((role, i) => (
                      <span key={i} className="bg-secondary text-foreground text-xs font-medium px-3 py-1.5 rounded-full border border-border/40">
                        {role}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">
                    If your workforce absorbs crisis as part of the job, this conversation is for you.
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection>
              <div className="bg-secondary rounded-2xl border border-border/40 p-8 lg:sticky lg:top-28">
                <h2 className="font-serif text-xl font-bold text-foreground mb-2">Talk to our team</h2>
                <p className="text-sm text-muted-foreground mb-6">
                  20 minutes. No pitch. Tell us what&#39;s happening with your staff, and we&#39;ll tell you honestly whether Recess can help.
                </p>

                {/* Pipedrive Scheduler */}
                <div className="bg-background rounded-xl border border-border/40 overflow-hidden mb-6">
                  <iframe
                    src="https://withrecess.pipedrive.com/scheduler/bE7DW9FO/insight-discussion"
                    title="Talk to the Recess team"
                    width="100%"
                    height="600"
                    style={{ maxWidth: "800px", border: "none" }}
                    allowFullScreen
                  />
                </div>

                <div className="border-t border-border/40 pt-5">
                  <p className="text-xs text-muted-foreground mb-2">Prefer to start with a diagnostic?</p>
                  <Button asChild variant="outline" className="rounded-full font-serif text-xs font-semibold w-full border-border hover:bg-background">
                    <Link href="https://pulse.withrecess.com" target="_blank">
                      Take the Frontline Team Emotional Health Index&#8482;
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </Link>
                  </Button>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
