import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you use the Recess website, Frontline Ally app and Recess Signal.",
  alternates: { canonical: "/terms" },
}

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children
}
