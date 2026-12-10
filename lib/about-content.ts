export const WHAT_IS_RECESS =
  "Recess is emotional infrastructure for frontline workers. It gives nurses, care staff, teachers and first responders a short, adaptive reset after hard shifts, and gives their leaders anonymous team-level insight into who is carrying the most strain, before it becomes sick leave or resignations."

export type Person = {
  name: string
  role: string
  image: string
  bio: string
  linkedin?: string
}

export const LEADERSHIP: Person[] = [
  {
    name: "Kelz Bethel",
    role: "Cofounder and CEO",
    image: "/images/team/kelz-bethel.png",
    bio: "Former psychologist and three-time founder with one exit. Builds technology for impact.",
  },
  {
    name: "Lisanne Fellinger",
    role: "Cofounder and CTO",
    image: "/images/team/lisanne-fellinger.jpg",
    bio: "Published neuroscientist in treatment-resistant depression turned software engineer. Built products for Disney and HBO.",
  },
  {
    name: "Matthew Swartz",
    role: "Chief Psychology Officer",
    image: "/images/team/matthew-swartz.jpg",
    bio: "Columbia-trained, with years of clinical practice, including at Rikers Island, New York City's main jail. He knows the toll of high-exposure work first-hand.",
  },
]

export const ADVISORS: Person[] = [
  {
    name: "Dr. Ayelet Hirshfeld, PhD",
    role: "Clinical advisor",
    image: "/images/team/ayelet-hirshfeld.webp",
    bio: "Clinical psychologist working on AI in trauma and high-risk workforces. Stanford postdoctoral fellow.",
  },
  {
    name: "Dr. Kwame Johnson, MD",
    role: "Clinical AI advisor",
    image: "/images/team/kwame-johnson.jpg",
    bio: "Duke-trained physician working on clinical AI. Formerly Google and Microsoft.",
  },
  {
    name: "Michael Lawrence",
    role: "Commercialisation advisor",
    image: "/images/team/michael-lawrence.jpg",
    bio: "Three healthcare exits. Formerly Google.",
  },
]

export type Backer = {
  name: string
  logo: string
  width: number
  height: number
  stacked?: boolean
  href?: string
}

// Logos live in /public/images/backers, trimmed to their edges. Stacked (square-ish) logos render taller so they read at the same visual weight as wide wordmarks.
export const BACKERS: Backer[] = [
  { name: "Bethnal Green Ventures", logo: "/images/backers/bgv.png", width: 1347, height: 879, stacked: true, href: "https://bethnalgreenventures.com" },
  { name: "gener8tor", logo: "/images/backers/gener8tor.png", width: 600, height: 119, href: "https://www.gener8tor.com" },
  { name: "Village Capital", logo: "/images/backers/village-capital.png", width: 1344, height: 185, href: "https://vilcap.com" },
  { name: "eLab by Columbia University", logo: "/images/backers/elab.png", width: 701, height: 730, stacked: true },
]
