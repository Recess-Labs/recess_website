import type { RegionId } from "@/lib/regions"

export const TEAM_CHECK_URL = "https://pulse.withrecess.com"
export const TEAM_CHECK_LABEL = "Take the 3-minute team check"
export const BOOK_URL = "/get-started"
export const BOOK_LABEL = "Talk to our team"
export const BUSINESS_CASE_URL = "/white-papers"

export const SOURCES = {
  nsi: {
    name: "NSI Nursing Solutions, 2026 National Health Care Retention & RN Staffing Report",
    href: "https://www.nsinursingsolutions.com/documents/library/nsi_national_health_care_retention_report.pdf",
  },
  beckers: { name: "Becker's Hospital Review: NSI 2026 figures", href: "https://www.beckershospitalreview.com/workforce/" },
  nurseOrg: { name: "Nurse.org: NSI 2026 figures", href: "https://nurse.org/articles/" },
  umn: {
    name: "University of Minnesota: first responder estimates",
    href: "https://www.health.umn.edu/",
  },
  mha: { name: "Mental Health America: EAP use", href: "https://mhanational.org/" },
  aaa: { name: "American Ambulance Association: EMS workforce shortage", href: "https://ambulance.org/" },
  jointCommission: {
    name: "The Joint Commission: workplace violence prevention",
    href: "https://www.jointcommission.org/resources/patient-safety-topics/workplace-violence-prevention/",
  },
  csa: {
    name: "CSA Group: National Standard of Canada, CSA Z1003",
    href: "https://www.csagroup.org/",
  },
  jrf: {
    name: "Joseph Rowntree Foundation: The hidden cost of low pay in social care (2026)",
    href: "https://www.jrf.org.uk/",
  },
  cqc2425: { name: "Care Quality Commission: State of Care 2024/25", href: "https://www.cqc.org.uk/publications/major-report/state-care" },
  cqc2526: {
    name: "Care Quality Commission: State of Care 2025/26, workforce",
    href: "https://www.cqc.org.uk/publications/major-report/state-care",
  },
  nhsProviders: { name: "NHS Providers: NHS Staff Survey 2024", href: "https://nhsproviders.org/" },
  nhsConfed: { name: "NHS Confederation: NHS Staff Survey 2025", href: "https://www.nhsconfed.org/" },
  hmuk: { name: "Healthcare Management UK: NHS cost of replacing a nurse", href: "https://www.google.com/search?q=Healthcare+Management+UK+cost+of+replacing+a+nurse" },
  hse: { name: "Health and Safety Executive: work-related stress", href: "https://www.hse.gov.uk/stress/" },
  nhsEmployers: {
    name: "NHS Employers: post-incident support framework (July 2026)",
    href: "https://www.nhsemployers.org/",
  },
  euOsha: {
    name: "European Agency for Safety and Health at Work: OSH Pulse 2022",
    href: "https://osha.europa.eu/en/facts-and-figures/osh-pulse-occupational-safety-and-health-post-pandemic-workplaces",
  },
  europarl: {
    name: "European Parliament: The health workforce crisis in the EU (2025)",
    href: "https://www.europarl.europa.eu/thinktank/en/home",
  },
  euDirective: {
    name: "EU Framework Directive on safety and health at work (89/391/EEC)",
    href: "https://osha.europa.eu/en/legislation/directives/the-osh-framework-directive/1",
  },
  who: { name: "World Health Organization: Mental health at work fact sheet", href: "https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work" },
  plos: {
    name: "PLoS ONE 2024: mental ill-health among humanitarian aid workers",
    href: "https://doi.org/10.1371/journal.pone.0292107",
  },
  southSudan: { name: "Humanitarian workers in South Sudan (PMC)", href: "https://www.ncbi.nlm.nih.gov/pmc/" },
  iso45003: { name: "ISO 45003: psychological health and safety at work", href: "https://www.iso.org/standard/64283.html" },
  comcare: { name: "Comcare: Commonwealth laws on psychosocial hazards", href: "https://www.comcare.gov.au/" },
  emdria: { name: "EMDR International Association: treatment guidelines", href: "https://www.emdria.org/" },
} as const

export type SourceId = keyof typeof SOURCES

export type Figure = { prefix?: string; value: string; text: string; source: SourceId }
export type Reason = { title: string; text: string; source?: SourceId; note?: string }
export type Sector = { slug: string; name: string }
export type StoryBeat = { time: string; title: string; text: string; screen: "none" | "checkin" | "session" | "drive" | "signal" }

export type HomeCopy = {
  metaTitle: string
  metaDescription: string
  heroSubline: string
  sectors: Sector[]
  familiar: string[]
  pattern: { events: [string, string, string, string]; threshold: string }
  costs: Figure[]
  eapHeader: string
  eapNote?: { text: string; source: SourceId }
  storyName: string
  story: StoryBeat[]
  whyNow: Reason[]
  trust: { title: string; text: string; link?: { label: string; href: string } }[]
  dataLine: string
  trustExtras: string[]
  finalExtra?: string
  sourcesUsed: SourceId[]
  spelling: "us" | "uk"
}

const SECTOR_LINES: Record<string, string> = {
  "residential-social-care": "For carers who sit with residents at the end of life, then carry on.",
  "hospitals-acute-care": "For nurses who go from a failed resuscitation straight to the next patient.",
  "mental-behavioural-health": "For staff who keep everyone safe in a crisis, then can't calm down.",
  "social-work-child-protection": "For social workers who carry every case home.",
  education: "For teachers who hear a disclosure, then teach the next lesson.",
  "emergency-services": "For responders who take the next call after the worst one.",
  "prisons-probation": "For officers who stay on alert for twelve hours, then can't switch off.",
  "humanitarian-ngo": "For aid workers who carry it far from home.",
}

export function sectorLine(slug: string) {
  return SECTOR_LINES[slug] ?? ""
}

const familiarBase = [
  "A carer sits with a resident as they die, then goes straight back onto the floor.",
  "A nurse is hit by a patient's relative. The form gets filed, and nothing else happens.",
  "A paramedic finishes a child's death call and is sent straight to the next one.",
  "Your best people start calling in sick after the hard weeks, then hand in their notice.",
]

const storyBase = (eu = false): StoryBeat[] => [
  {
    time: "3:40pm",
    title: "A resident dies on Priya's shift.",
    text: "There's no time to stop, so she carries on.",
    screen: "none",
  },
  {
    time: "7:30pm",
    title: "Shift over. Before she drives home, Priya opens Recess.",
    text: "A 30-second anonymous check-in asks how she's doing.",
    screen: "checkin",
  },
  {
    time: "7:31pm",
    title: eu ? "Recess suggests a session based on what she told it in the check-in." : "Recess picks a 10-minute session for how she feels right now.",
    text: "Guided eye movements, sounds and taps calm her body, using techniques from EMDR, a trauma therapy recommended by the World Health Organization.",
    screen: "session",
  },
  {
    time: "7:42pm",
    title: "She drives home calmer.",
    text: "With something left for her family.",
    screen: "drive",
  },
  {
    time: "Monday",
    title: eu
      ? "Her manager sees, in anonymised team results, that the team has been under more strain."
      : "Her manager sees that strain on the team has been rising for three weeks.",
    text: "It shows the team, not who. Recess suggests a next step, and the manager already has a plan for it.",
    screen: "signal",
  },
]

const trustBase = (spelling: "us" | "uk") => [
  { title: "Anonymous.", text: "Check-ins are anonymous. Leaders see combined team results, never individuals." },
  { title: "Never used against staff.", text: "Nothing in Recess is used for performance management." },
  {
    title: "Safe.",
    text: "If a session brings something up, it stops and the person is taken straight to an emergency helpline and other support.",
  },
  {
    title: "Grounded in science.",
    text: `Built on techniques from EMDR, recognised in treatment guidelines from the World Health Organization and others.`.replace(
      "recognised",
      spelling === "us" ? "recognized" : "recognised",
    ),
    link: { label: "Read the science", href: "/science" },
  },
]

const us: HomeCopy = {
  metaTitle: "Support for Frontline Staff After Hard Shifts | Recess",
  metaDescription:
    "Recess helps nurses, first responders and frontline staff come down after hard shifts, and shows leaders which teams are struggling.",
  heroSubline:
    "Recess helps frontline staff come down after hard shifts, and shows leaders which teams are carrying too much, before people go off sick or leave.",
  sectors: [
    { slug: "hospitals-acute-care", name: "Hospitals" },
    { slug: "mental-behavioural-health", name: "Behavioral health" },
    { slug: "residential-social-care", name: "Senior living & residential care" },
    { slug: "social-work-child-protection", name: "Child welfare" },
    { slug: "education", name: "K-12 schools" },
    { slug: "emergency-services", name: "Police, fire & EMS" },
    { slug: "prisons-probation", name: "Corrections" },
    { slug: "humanitarian-ngo", name: "Humanitarian teams" },
  ],
  familiar: familiarBase,
  pattern: { events: ["A patient death", "An assault", "A child in crisis", "A violent call"], threshold: "Sick days, mistakes, resignations" },
  costs: [
    { value: "$60,090", text: "to replace one bedside nurse. Nurse turnover rose to 17.6% in 2025.", source: "nsi" },
    { value: "22.5%", text: "of behavioral health nurses leave each year, the highest of any specialty.", source: "nsi" },
    { value: "20–30%", text: "of EMTs and paramedics leave their jobs every year.", source: "aaa" },
  ],
  eapHeader: "Your EAP (employee assistance program)",
  eapNote: { text: "Only about 4% of US employees use their EAP each year.", source: "mha" },
  storyName: "Priya",
  story: storyBase(),
  whyNow: [
    {
      title: "It's already costing you.",
      text: "Every nurse who leaves costs about $60,090. Every point of nurse turnover costs the average hospital $295,000 a year.",
      source: "nsi",
    },
    {
      title: "The rules now expect it.",
      text: "The Joint Commission requires workplace violence programs to include follow-up and support for staff after an incident. The same rules now cover accredited behavioral health services (since July 2024) and nursing care centers and assisted living (since July 2025).",
      source: "jointCommission",
    },
    { title: "It builds every shift you wait.", text: "It's far easier to help a team after one hard week than after a hard year." },
    { title: "Starting is easy.", text: "Recess Foundation needs no app, so you can start with your managers this month." },
    {
      title: "In Canada, too.",
      text: "Recess helps you put Canada's National Standard for Psychological Health and Safety in the Workplace into practice. It's a voluntary standard built around 13 workplace factors that affect mental health.",
      source: "csa",
    },
  ],
  trust: trustBase("us"),
  dataLine: "Your data is stored securely in the US.",
  trustExtras: [],
  sourcesUsed: ["nsi", "beckers", "nurseOrg", "aaa", "mha", "jointCommission", "csa", "who", "emdria"],
  spelling: "us",
}

const uk: HomeCopy = {
  metaTitle: "Staff Wellbeing for Care Homes, NHS & Frontline | Recess",
  metaDescription:
    "Recess helps care, NHS and frontline staff come down after hard shifts, and shows leaders which teams are struggling before people leave.",
  heroSubline: us.heroSubline,
  sectors: [
    { slug: "residential-social-care", name: "Care homes & children's homes" },
    { slug: "hospitals-acute-care", name: "NHS hospitals" },
    { slug: "mental-behavioural-health", name: "Mental health services" },
    { slug: "social-work-child-protection", name: "Social work & children's services" },
    { slug: "education", name: "Schools & trusts" },
    { slug: "emergency-services", name: "Police, fire & ambulance" },
    { slug: "prisons-probation", name: "Prisons & probation" },
    { slug: "humanitarian-ngo", name: "Humanitarian teams" },
  ],
  familiar: [familiarBase[0], "A care worker is hit by a resident with dementia and told it's part of the job.", familiarBase[2], familiarBase[3]],
  pattern: { events: ["A death", "An assault", "A child in crisis", "A safeguarding incident"], threshold: "Sickness absence, agency cover, resignation" },
  costs: [
    {
      value: "£7,870",
      text: "to replace one care worker, covering recruitment, training, agency cover and the time it takes to train them.",
      source: "jrf",
    },
    { prefix: "Nearly", value: "1 in 4", text: "care home staff in England leave every year.", source: "cqc2526" },
    {
      value: "1 in 7",
      text: "NHS staff were physically attacked by patients or the public last year, and 42% were unwell because of work-related stress.",
      source: "nhsConfed",
    },
  ],
  eapHeader: "Your employee assistance phone line",
  storyName: "Priya",
  story: storyBase(),
  whyNow: [
    {
      title: "It's already costing you.",
      text: "About £7,870 to replace one care worker, and up to £12,000 to replace a fully trained nurse, according to an older NHS estimate.",
      source: "jrf",
    },
    {
      title: "It's the law.",
      text: "Employers must assess the risk of stress at work and act on it, just like any other health and safety risk. In July 2026, NHS Employers published a framework on supporting staff after violence and abuse.",
      source: "hse",
    },
    {
      title: "Inspectors are asking.",
      text: "The Care Quality Commission checks whether you look after staff wellbeing and safety. Recess gives you a working system, and trends that show it's being used.",
      source: "cqc2425",
    },
    {
      title: "Starting is easy.",
      text: "Recess Foundation needs no app, so you can start with your managers this month, before winter and before the financial year ends on 31 March.",
    },
  ],
  trust: trustBase("uk"),
  dataLine: "Built to meet UK data protection law. Your data is stored in the UK.",
  trustExtras: ["Recess is part of Bethnal Green Ventures' Tech for Good programme."],
  sourcesUsed: ["jrf", "cqc2526", "cqc2425", "nhsConfed", "nhsProviders", "hmuk", "hse", "nhsEmployers", "who", "emdria"],
  spelling: "uk",
}

const eu: HomeCopy = {
  metaTitle: "Psychosocial Risk Support for Frontline Teams | Recess",
  metaDescription:
    "Recess gives frontline staff a 10-minute reset after hard shifts, and gives leaders anonymised team trends to manage psychosocial risk.",
  heroSubline:
    "Recess helps frontline staff come down after hard shifts, and gives leaders anonymised team trends so they can act on psychosocial risk early.",
  sectors: [
    { slug: "residential-social-care", name: "Residential & elder care" },
    { slug: "hospitals-acute-care", name: "Hospitals" },
    { slug: "mental-behavioural-health", name: "Mental health services" },
    { slug: "social-work-child-protection", name: "Social work" },
    { slug: "education", name: "Schools" },
    { slug: "emergency-services", name: "Emergency services" },
    { slug: "prisons-probation", name: "Prisons & probation" },
    { slug: "humanitarian-ngo", name: "Humanitarian teams" },
  ],
  familiar: familiarBase,
  pattern: { events: ["A death", "An assault", "A child in crisis", "A violent call-out"], threshold: "Sick leave, errors, resignations" },
  costs: [
    {
      value: "46%",
      text: "of EU workers face severe time pressure or work overload, the risk most strongly linked to poor mental health.",
      source: "euOsha",
    },
    {
      prefix: "More than",
      value: "1 in 4",
      text: "EU workers have had stress, depression or anxiety caused or made worse by work.",
      source: "euOsha",
    },
    { value: "20", text: "EU countries report shortages of doctors, and 15 report shortages of nurses.", source: "europarl" },
  ],
  eapHeader: "Your staff counselling line",
  storyName: "Priya",
  story: storyBase(true),
  whyNow: [
    {
      title: "It's a legal duty.",
      text: "European employers must assess risks to workers' safety and health, and European guidance is clear that this includes psychosocial risks.",
      source: "euDirective",
    },
    { title: "Staff shortages aren't easing.", text: "20 EU countries report shortages of doctors, and 15 report shortages of nurses.", source: "europarl" },
    { title: "Winter is when absence peaks.", text: "Start before it hits." },
    {
      title: "Starting is easy.",
      text: "Recess Foundation needs no app, so you can start with your managers and staff representatives this month.",
    },
  ],
  trust: [
    { title: "Staff choose.", text: "Staff choose what they share in the check-in." },
    { title: "Anonymised.", text: "Leaders see anonymised team results only, never individuals." },
    { title: "Never used against staff.", text: "Nothing is used for performance management." },
    trustBase("uk")[3],
  ],
  dataLine: "Built for GDPR, Europe's data protection law, with data stored in the EU.",
  trustExtras: [],
  finalExtra: "We'll help you brief your works council or staff representatives before rollout.",
  sourcesUsed: ["euOsha", "europarl", "euDirective", "who", "emdria"],
  spelling: "uk",
}

const intl: HomeCopy = {
  metaTitle: "Mental Health Support for Frontline Teams | Recess",
  metaDescription:
    "Recess helps health, emergency and humanitarian staff come down after hard shifts, and shows leaders which teams are struggling.",
  heroSubline: us.heroSubline,
  sectors: [
    { slug: "hospitals-acute-care", name: "Hospitals & health systems" },
    { slug: "residential-social-care", name: "Aged & disability care" },
    { slug: "emergency-services", name: "Emergency services" },
    { slug: "humanitarian-ngo", name: "Humanitarian & NGO teams" },
    { slug: "mental-behavioural-health", name: "Mental health services" },
    { slug: "social-work-child-protection", name: "Social work" },
    { slug: "education", name: "Schools" },
    { slug: "prisons-probation", name: "Prisons & probation" },
  ],
  familiar: familiarBase,
  pattern: { events: ["A death", "An assault", "A child in crisis", "A field emergency"], threshold: "Sick leave, errors, resignations" },
  costs: [
    { value: "12bn", text: "working days are lost around the world every year to depression and anxiety.", source: "who" },
    {
      prefix: "Up to",
      value: "1 in 4",
      text: "aid workers show signs of post-traumatic stress, and up to 39% show signs of depression.",
      source: "plos",
    },
    { value: "$60,090", text: "to replace one nurse in a US hospital, a useful benchmark for health systems anywhere.", source: "nsi" },
  ],
  eapHeader: "Your staff counselling line",
  storyName: "Priya",
  story: storyBase(),
  whyNow: [
    {
      title: "There's now a global standard.",
      text: "ISO 45003 sets out how organisations should manage risks to mental health at work. Recess helps you put it into practice.",
      source: "iso45003",
    },
    { title: "Boards and funders want proof.", text: "They increasingly ask how you meet your duty of care to staff." },
    { title: "Starting is easy.", text: "Recess Foundation needs no app, so you can start with your managers this month." },
  ],
  trust: trustBase("uk"),
  dataLine: "Available in other languages on request. Low-bandwidth and offline versions are available for teams with poor signal.",
  trustExtras: [],
  finalExtra: "We're building our first partnerships in your region. If your teams deal with trauma as part of the job, let's talk.",
  sourcesUsed: ["who", "plos", "nsi", "iso45003", "emdria"],
  spelling: "uk",
}

const anz: HomeCopy = {
  ...intl,
  metaTitle: "Psychosocial Hazard Support for Frontline Teams | Recess",
  metaDescription:
    "Recess helps frontline staff come down after hard shifts and helps employers manage psychosocial hazards at work.",
  whyNow: [
    intl.whyNow[0],
    {
      title: "Australia and New Zealand.",
      text: "Australian law now requires employers to identify and control psychosocial hazards, meaning risks to mental health from how work is designed and managed.",
      source: "comcare",
    },
    ...intl.whyNow.slice(1),
  ],
  finalExtra: undefined,
  sourcesUsed: [...intl.sourcesUsed, "comcare"],
}

const COPY: Record<RegionId, HomeCopy> = { us, uk, eu, anz, intl }

export function getHomeCopy(region: RegionId) {
  return COPY[region]
}

export const FAQ = (spelling: "us" | "uk") => [
  {
    q: "What is Recess?",
    a: "Recess, emotional infrastructure for frontline workers, helps staff come down after hard shifts, and shows leaders which teams are carrying too much, before people go off sick or leave.",
  },
  {
    q: "How is Recess different from a counselling line or a wellbeing app?".replace("counselling", spelling === "us" ? "counseling" : "counselling"),
    a: `A ${spelling === "us" ? "counseling" : "counselling"} line waits for staff to call, and wellbeing apps are built for everyday stress. Recess is built for people who deal with trauma at work. Staff use it between shifts, and leaders get an early warning.`,
  },
  {
    q: "Is Recess therapy?",
    a: `No. It uses techniques from EMDR, a ${spelling === "us" ? "recognized" : "recognised"} trauma therapy, in short guided sessions. It works alongside ${spelling === "us" ? "counseling" : "counselling"} and peer support.`,
  },
  { q: "Can managers see what staff do in Recess?", a: "No. Check-ins are anonymous, and leaders only see combined team results." },
  {
    q: "How long does it take to start?",
    a: `Most ${spelling === "us" ? "organizations" : "organisations"} are up and running within a few weeks, including a training day. Recess Foundation, the first step, needs no app at all.`,
  },
]
