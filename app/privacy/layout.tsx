import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy and Anonymity",
  description: "How Recess collects, uses and protects personal data. Check-ins are anonymous and managers never see individual answers.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children
}
