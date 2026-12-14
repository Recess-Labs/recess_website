import type { Metadata } from "next"
import Link from "next/link"
import { PageWrapper } from "@/components/page-wrapper"
import { HomeButton, StatusPage } from "@/components/status-page"

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <PageWrapper>
      <StatusPage
        eyebrow="404 · Page not found"
        title="This page took a different path."
        body="The link may be old, or the page may have moved. Everything else is right where you left it."
        actions={
          <>
            <HomeButton />
            <Link
              href="/blog"
              className="inline-flex items-center rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Browse the blog
            </Link>
          </>
        }
      />
    </PageWrapper>
  )
}
