import { HeartHandshake, LayoutGrid, LifeBuoy, type LucideIcon, Sparkles, Users, Waves, Zap } from "lucide-react"

type CategoryStyle = { icon: LucideIcon; tone: string }

const STYLES: Record<string, CategoryStyle> = {
  all: { icon: LayoutGrid, tone: "bg-lavender" },
  "beyond-the-eap": { icon: LifeBuoy, tone: "bg-sky" },
  "after-an-incident": { icon: HeartHandshake, tone: "bg-rose" },
  "secondary-trauma": { icon: Waves, tone: "bg-peach" },
  "still-wired": { icon: Zap, tone: "bg-butter" },
  "burnout-and-retention": { icon: Users, tone: "bg-mint" },
  "inside-recess": { icon: Sparkles, tone: "bg-lavender" },
}

export function getCategoryStyle(slug: string): CategoryStyle {
  return STYLES[slug] ?? STYLES.all
}
