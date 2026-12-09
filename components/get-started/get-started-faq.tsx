import { ChevronDown } from "lucide-react"

const faqs = [
  { q: "Is this a sales call?", a: "No. It's a conversation about your team." },
  { q: "Do I need to prepare?", a: "No." },
  {
    q: "What does Recess cost?",
    a: "It depends on team size. We'll give you a clear figure if it's a fit.",
  },
]

export function GetStartedFaq() {
  return (
    <section aria-labelledby="faq-heading" className="border-t border-border/40 bg-background py-16 lg:py-20">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 sm:px-6">
        <h2 id="faq-heading" className="font-serif text-2xl font-bold text-foreground md:text-3xl">
          Before you book
        </h2>
        <div className="flex flex-col divide-y divide-border/60 border-y border-border/60">
          {faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-lg font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
