import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Confirm your Champion place",
  robots: { index: false, follow: false },
}

export default function ConfirmChampionLayout({ children }: { children: React.ReactNode }) {
  return children
}
