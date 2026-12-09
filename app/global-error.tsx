"use client"

import { Rubik, DM_Sans } from "next/font/google"
import { HomeButton, StatusPage } from "@/components/status-page"
import "./globals.css"

const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik" })
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" })

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en" className={`${rubik.variable} ${dmSans.variable} bg-background`}>
      <body className="font-sans antialiased">
        <main className="flex min-h-screen flex-col justify-center bg-lavender">
          <StatusPage
            eyebrow="Something went wrong"
            title="We hit a bump on our side."
            body="The site couldn't load properly. Try again, or head back to the homepage."
            showLinks={false}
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
        </main>
      </body>
    </html>
  )
}
