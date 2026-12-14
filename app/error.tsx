"use client"

import { useEffect } from "react"
import { PageWrapper } from "@/components/page-wrapper"
import { HomeButton, StatusPage } from "@/components/status-page"

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <PageWrapper>
      <StatusPage
        eyebrow="Something went wrong"
        title="We hit a bump on our side."
        body="This one is on us, not you. Try loading the page again. If it keeps happening, head back to the homepage."
        actions={
          <>
            <HomeButton />
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Try again
            </button>
          </>
        }
      />
    </PageWrapper>
  )
}
