export const BLOG_CATEGORIES = [
  {
    slug: "beyond-the-eap",
    label: "Beyond the EAP",
    description: "Why employee assistance programs miss frontline staff, and what to add.",
  },
  {
    slug: "after-an-incident",
    label: "After an incident",
    description: "What staff need in the hours and days after violence or a death.",
  },
  {
    slug: "secondary-trauma",
    label: "Secondary trauma",
    description: "Secondary traumatic stress, compassion fatigue and burnout, explained.",
  },
  {
    slug: "still-wired",
    label: "Still wired",
    description: "Why people can't switch off after hard shifts, and how to reset.",
  },
  {
    slug: "burnout-and-retention",
    label: "Burnout and retention",
    description: "The cost of turnover and the evidence on keeping people.",
  },
  {
    slug: "inside-recess",
    label: "Inside Recess",
    description: "The science and product behind the 10-minute reset.",
  },
] as const

export type BlogCategorySlug = (typeof BLOG_CATEGORIES)[number]["slug"]
