import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NotReadyCta() {
  return (
    <section aria-labelledby="not-ready-heading" className="bg-secondary py-16 lg:py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex flex-col gap-2">
          <h2 id="not-ready-heading" className="font-serif text-2xl font-bold text-foreground">
            Not ready to talk yet?
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            Take our 3-minute team check and see where strain may be building in your team.
          </p>
        </div>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="h-12 w-full shrink-0 rounded-full border-foreground font-serif font-semibold md:w-auto"
        >
          <Link href="https://pulse.withrecess.com" target="_blank" rel="noopener noreferrer">
            Check your team
            <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
