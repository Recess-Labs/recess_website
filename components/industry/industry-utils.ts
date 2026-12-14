import type { Industry } from "@/lib/industries"

export const ACCENT_BG: Record<Industry["accent"], string> = {
  blush: "bg-blush",
  peach: "bg-peach",
  mint: "bg-mint",
  sky: "bg-sky",
  butter: "bg-butter",
  rose: "bg-rose",
}

const RECESS_MARKER = "Recess, emotional infrastructure"

export function splitIntro(intro: string) {
  const index = intro.indexOf(RECESS_MARKER)
  if (index === -1) return { pain: intro, recess: "" }
  return { pain: intro.slice(0, index).trim(), recess: intro.slice(index).trim() }
}
