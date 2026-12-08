export const SITE_URL = "https://www.withrecess.com"

export const SHARED = {
  bookLabel: "Book a free strategy call",
  bookHref: "/get-started",
  underButton:
    "30 minutes with someone from our team. You'll leave knowing where strain is building in your team, whether you work with us or not.",
  notTheDecider: "Not the one who decides? Book anyway, and we'll help you make the case.",
  businessCaseLabel: "Get the business case",
  businessCaseNote: "A one-page summary to share with your leadership",
  businessCaseHref: "/white-papers",
  privacy: "They never see who used Recess or what anyone shared.",
  safety:
    "If a session brings something up, it stops and the person is taken straight to an emergency helpline and other support.",
  setup: "Most organisations are up and running within a few weeks, including a training day.",
  languages:
    "Available in other languages on request. Low-bandwidth and offline versions are available for teams with poor signal.",
}

export type Stat = { value: string; label: string; source: string }
export type Step = { title: string; text: string }
export type CaseItem = { title: string; text: string; figure?: string; figureNote?: string }
export type Faq = { q: string; a: string }

export type Industry = {
  slug: string
  name: string
  shortName: string
  audience: string
  seo: {
    title: string
    description: string
    primary: string
    secondary: string[]
  }
  h1: string
  intro: string
  heroUnder: string
  image: { src: string; alt: string; caption: string }
  accent: "blush" | "peach" | "mint" | "sky" | "butter" | "rose"
  moments: string[]
  momentsClose: string
  statsHeading: string
  stats: Stat[]
  gapHeading: string
  gap: string
  howHeading: string
  steps: Step[]
  privacyLead: string
  extraNote?: string
  caseHeading: string
  caseItems: CaseItem[]
  caseCta: string
  faqHeading: string
  faqs: Faq[]
  closeHeading: string
  closeText: string
}

const step1 = "Book a free strategy call."
const step2 = "See where the strain is."
const sessionStop: Faq = {
  q: "What if a session brings something up?",
  a: "The session stops, and the person is taken straight to an emergency helpline and other support.",
}
const setupFaq = (who: string): Faq => ({
  q: "How long does it take to set up?",
  a: `Most ${who} are up and running within a few weeks, including a training day.`,
})
const hseInjuries = (uk = true): Stat => ({
  value: "3rd",
  label: `biggest cause of injuries reported in ${uk ? "UK " : ""}health and social care is violence and aggression`,
  source: "Health and Safety Executive, the UK's workplace safety regulator",
})

export const INDUSTRIES: Industry[] = [
  {
    slug: "residential-social-care",
    name: "Residential & Social Care",
    shortName: "Residential care",
    audience: "Care homes, home care and children's homes",
    seo: {
      title: "Care Home Staff Wellbeing & Support | Recess",
      description:
        "Care staff deal with death, aggression and crisis every week. Recess gives them 10 minutes to reset during the shift. Book a free strategy call.",
      primary: "care home staff wellbeing",
      secondary: [
        "care worker burnout",
        "supporting care staff after a resident dies",
        "care home staff turnover",
        "children's home staff support",
      ],
    },
    h1: "Care home staff wellbeing, built for the shifts that hurt",
    intro:
      "Care workers deal with death, grief and aggression as part of the job, and it builds up until they go off sick or leave. Recess, emotional infrastructure for frontline workers, gives care staff a 10-minute way to reset during the shift, and shows managers where strain is building before they lose people.",
    heroUnder: "30 minutes with someone from our team. You'll leave knowing where strain is building in your homes.",
    image: {
      src: "/images/industries/healthcare.jpg",
      alt: "A care worker supporting an older resident in a care home",
      caption: "Ten minutes in a break, before the next resident.",
    },
    accent: "blush",
    moments: [
      "A carer sits with a resident as they die, then goes straight back onto the floor because the rota is short",
      "Someone gets hit by a resident with dementia and is told it's \"part of the job\"",
      "Your night staff deal with a missing young person and an allegation, then still do the 7am handover",
      "Your most reliable senior carer starts calling in sick after the hard weeks",
    ],
    momentsClose: "They hold it together for everyone else. Then they get home and can't switch off.",
    statsHeading: "Why are so many care workers leaving?",
    stats: [
      {
        value: "1 in 4",
        label: "care home staff in England leave every year",
        source: "Care Quality Commission, the body that inspects care homes in England, 2024/25",
      },
      {
        value: "52%",
        label: "of care workers had been physically or verbally attacked at work in the last three years",
        source: "GMB trade union survey of 1,600 care workers, 2026",
      },
      hseInjuries(false),
    ],
    gapHeading: "Why your current support isn't reaching care staff",
    gap: "Most care providers offer a counselling phone line, training and maybe a wellbeing app. None of it reaches the carer at 3am after a resident has died. A phone line waits for someone to call, and most people never do. Wellbeing apps teach general relaxation, not how to come down after a death or an assault. Recess is built for that moment, and it fits in a break.",
    howHeading: "How Recess supports care home staff",
    steps: [
      { title: step1, text: "We'll talk through your homes, your rota pressures and your recent incidents." },
      {
        title: step2,
        text: "Staff answer a 3-minute check-in, and you see which homes and shifts are struggling most, nights included.",
      },
      {
        title: "Give staff a reset every shift.",
        text: "After a hard moment, staff open Recess for a 10-minute guided session using eye movements, sounds and taps that calm the body. No talking it through. Managers get a clear plan for what to do after a death, an assault or a safeguarding incident.",
      },
    ],
    privacyLead: "Managers see how the team is doing overall.",
    caseHeading: "The business case for supporting care staff",
    caseItems: [
      {
        title: "What one leaver costs",
        figure: "£8,000+",
        figureNote: "to replace one care worker in the UK (Joseph Rowntree Foundation, 2026)",
        text: "More than £8,000 per care worker. The Joseph Rowntree Foundation, a UK research charity, found median costs of £800 to recruit, £884 to train, £3,684 in agency cover, and £3,288 in lost time while a new worker learns the job (2026). We'll work out your number with you on the call.",
      },
      {
        title: "What the rules say",
        text: "In England, the Care Quality Commission checks whether you look after staff wellbeing and safety, and Ofsted inspects children's homes. In every country, health and safety law covers stress and violence at work.",
      },
      {
        title: "Why it matters for residents",
        text: "Research in English care homes found poorer care was more likely where staff burnout was higher.",
      },
    ],
    caseCta: "Get the business case for care providers",
    faqHeading: "Questions care managers ask",
    faqs: [
      {
        q: "How can I support care staff after a resident dies?",
        a: "Give them a few minutes and a way to calm down before the next task, then check in over the next few days. Recess gives staff a 10-minute guided session they can use in a break straight away.",
      },
      {
        q: "Is Recess therapy?",
        a: "No. It's a short guided reset for the working day. It doesn't replace counselling or a phone line, and it points people to more help when they need it.",
      },
      sessionStop,
      setupFaq("care providers"),
      {
        q: "Will it help with our inspection?",
        a: "It gives you a working system for staff wellbeing and evidence that staff use it, which is what inspectors ask about. It can't guarantee a rating.",
      },
    ],
    closeHeading: "The next resignation is already building",
    closeText:
      "It started with the last hard shift nobody had time to talk about. In 30 minutes, we'll show you where it's building in your homes and what to do first.",
  },
  {
    slug: "hospitals-acute-care",
    name: "Hospitals & Acute Care",
    shortName: "Hospitals",
    audience: "Hospitals, wards, emergency departments and acute trusts",
    seo: {
      title: "Support for Nurses After Workplace Violence | Recess",
      description:
        "Nurses go straight from a death or an assault to the next patient. Recess gives them 10 minutes to reset on shift. Book a free strategy call.",
      primary: "support for nurses after workplace violence",
      secondary: [
        "nurse burnout solutions for hospitals",
        "post-incident support for healthcare workers",
        "reduce nurse turnover",
        "NHS staff wellbeing",
      ],
    },
    h1: "Support for nurses and hospital staff after the hardest moments",
    intro:
      "Hospital staff face patient deaths, violence and failed resuscitations, then go straight to the next patient. Recess, emotional infrastructure for frontline workers, gives nurses a 10-minute way to reset after hard moments, and shows leaders which wards are struggling before people leave.",
    heroUnder: "30 minutes with someone from our team. You'll leave knowing where strain is building on your wards.",
    image: {
      src: "/images/industries/hospitals.png",
      alt: "A nurse in scrubs pausing for a quiet moment in a hospital corridor at night",
      caption: "Between the last patient and the next one.",
    },
    accent: "sky",
    moments: [
      "A resuscitation fails at 4am, and the nurse is back with patients ten minutes later",
      "A patient's relative hits a healthcare assistant. The incident form gets filed, and nothing else happens",
      "Your steadiest senior nurse starts snapping at juniors",
      "Newly qualified nurses leave in their first year and say the job \"wasn't what they expected\"",
    ],
    momentsClose: "They hold it together for the patient in front of them. Then they drive home and replay it.",
    statsHeading: "Why is nurse burnout getting worse?",
    stats: [
      {
        value: "$60,090",
        label: "is what it costs a US hospital to replace one bedside nurse. Nurse turnover rose to 17.6% in 2025",
        source: "NSI Nursing Solutions, 2026 national report",
      },
      {
        value: "42%",
        label: "of NHS staff (the UK's National Health Service) often or always feel worn out at the end of a shift",
        source: "NHS Staff Survey, 2024",
      },
      hseInjuries(),
    ],
    gapHeading: "Why your current support isn't reaching nurses",
    gap: "Most advice on nurse burnout is about better rotas and less paperwork. That helps, but it doesn't touch what's left after a death or an assault. Debriefs happen when there's time, and there rarely is. Counselling phone lines wait for a call that usually doesn't come: only about 4% of US employees use theirs each year. Recess works in the 10 minutes a nurse actually has, on the body, without talking it through.",
    howHeading: "How Recess supports hospital staff",
    steps: [
      { title: step1, text: "We'll look at your busiest wards and how you support staff after incidents now." },
      { title: step2, text: "Staff answer a 3-minute check-in, and you see which wards and shifts are struggling most." },
      {
        title: "Give staff a reset after every incident.",
        text: "Nurses open Recess for a 10-minute guided session using eye movements, sounds and taps that calm the body. Managers get the same follow-up plan after violence, so support doesn't depend on who's in charge that night.",
      },
    ],
    privacyLead: "Managers see how the team is doing overall.",
    caseHeading: "The business case for supporting nurses",
    caseItems: [
      {
        title: "What one leaver costs",
        figure: "$60,090",
        figureNote: "to replace one bedside nurse in the US (NSI Nursing Solutions, 2026). Up to £12,000 in the NHS.",
        text: "About $60,090 per bedside nurse in the US (NSI Nursing Solutions, 2026). In the UK, NHS analysis puts the cost of replacing a fully trained nurse at up to £12,000. We'll work out your number with you on the call.",
      },
      {
        title: "What the rules say",
        text: "In the US, the Joint Commission (the organisation that accredits many US hospitals) requires every hospital's workplace violence programme to include follow-up and support for staff who are hurt or who witness violence. In the UK, NHS Employers (the body that represents NHS organisations) published a framework in July 2026 on supporting staff after violence and abuse.",
      },
      {
        title: "Why it matters for patients",
        text: "Staff who stay are staff who know your patients and your wards.",
      },
    ],
    caseCta: "Get the business case for hospitals",
    faqHeading: "Questions hospital leaders ask",
    faqs: [
      {
        q: "What support should nurses get after workplace violence?",
        a: "First, safety and medical care. Then a way to calm down before going back to patients, and follow-up in the days after. Recess covers the part most hospitals struggle with: support that reaches the nurse during the shift.",
      },
      {
        q: "How does Recess fit with debriefs?",
        a: "It works alongside them. Debriefs happen sometimes and in groups. Recess is there for each person, every shift, in 10 minutes.",
      },
      {
        q: "Does Recess meet the Joint Commission requirement?",
        a: "It helps you provide the follow-up and support the standard asks for, and gives you a record of it. Meeting the standard still depends on your whole programme.",
      },
      sessionStop,
      setupFaq("hospitals"),
    ],
    closeHeading: "Your next leaver has already had their worst shift",
    closeText: "In 30 minutes, we'll show you where strain is building on your wards and what to put in place first.",
  },
  {
    slug: "mental-behavioural-health",
    name: "Mental & Behavioural Health",
    shortName: "Mental health",
    audience: "Mental health trusts, psychiatric units and behavioral health services",
    seo: {
      title: "Behavioral Health Staff Burnout Support | Recess",
      description:
        "Mental health staff deal with restraint, self-harm and assault, then carry on. Recess gives them 10 minutes to reset on shift. Book a free strategy call.",
      primary: "behavioral health staff burnout",
      secondary: [
        "mental health staff wellbeing",
        "secondary trauma in mental health staff",
        "supporting staff after restraint",
        "mental health nurse turnover",
        "psychiatric staff assaults",
      ],
    },
    h1: "Support for mental health staff, after the moments no one else sees",
    intro:
      "Mental health staff work with people at their most distressed. They're more likely than most to be hurt at work, to deal with self-harm and to carry it home. Recess, emotional infrastructure for frontline workers, gives staff a 10-minute way to reset during the shift, and shows leaders where strain is building before people leave. (In the US this is called behavioral health.)",
    heroUnder: "30 minutes with someone from our team. You'll leave knowing where strain is building in your services.",
    image: {
      src: "/images/industries/mental-health.png",
      alt: "A mental health support worker taking a quiet break in a staff room on a ward",
      caption: "Back on the ward within the hour, steadier.",
    },
    accent: "mint",
    moments: [
      "A patient has to be restrained, and the staff member is back on the ward within the hour",
      "Someone finds a patient who has hurt themselves, writes it up and finishes the shift",
      "Your best support worker has started avoiding certain patients",
      "Agency staff fill the rota, and the patients who need familiar faces get strangers",
    ],
    momentsClose: "They stay calm for people in crisis. Then they get home and can't calm down.",
    statsHeading: "Why do mental health staff burn out so fast?",
    stats: [
      {
        value: "22.5%",
        label: "of behavioral health nurses in the US leave each year, the highest rate of any nursing specialty",
        source: "NSI Nursing Solutions, 2026",
      },
      {
        value: "July 2024",
        label: "is when US mental health and addiction services accredited by the Joint Commission (the US body that accredits healthcare organisations) had to start having a plan to support staff after workplace violence",
        source: "The Joint Commission, 2024",
      },
      hseInjuries(),
    ],
    gapHeading: "Why your current support isn't reaching mental health staff",
    gap: "Your staff are trained to look after everyone else's mental health, which often makes them the last to ask for help themselves. Group reflection and supervision help, but they happen weekly or monthly. The moment after a restraint or a self-harm incident happens on a Tuesday afternoon. Recess is there for that moment, in 10 minutes, without anyone having to explain themselves.",
    howHeading: "How Recess supports mental health staff",
    steps: [
      {
        title: step1,
        text: "We'll look at your wards or services, your incidents and how staff are supported afterwards now.",
      },
      { title: step2, text: "Staff answer a 3-minute check-in, and you see which wards and shifts are struggling most." },
      {
        title: "Give staff a reset after every incident.",
        text: "Staff open Recess for a 10-minute guided session using eye movements, sounds and taps that calm the body. Managers get the same plan after restraint, assault and serious incidents.",
      },
    ],
    privacyLead: "Managers see how the team is doing overall.",
    caseHeading: "The business case for supporting mental health staff",
    caseItems: [
      {
        title: "What one leaver costs",
        figure: "$60,090",
        figureNote: "to replace one nurse in a US hospital, a healthcare benchmark (NSI Nursing Solutions, 2026). Mental health services lose staff fastest.",
        text: "As a healthcare benchmark, replacing one nurse costs a US hospital about $60,090 (NSI Nursing Solutions, 2026), and NHS analysis puts it at up to £12,000 in the UK. Mental health services lose staff faster than any other part of healthcare. We'll work out your number with you on the call.",
      },
      {
        title: "What the rules say",
        text: "In the US, accredited mental health services must support staff after workplace violence. In the UK, health and safety law covers stress and violence at work, and the Care Quality Commission (England's health and care inspector) checks staff wellbeing.",
      },
      {
        title: "Why it matters for patients",
        text: "When the same staff stay, patients feel safer and there are fewer incidents.",
      },
    ],
    caseCta: "Get the business case for mental health services",
    faqHeading: "Questions mental health leaders ask",
    faqs: [
      {
        q: "What is secondary trauma?",
        a: "It's the stress that comes from repeatedly seeing or hearing about other people's trauma. It can cause poor sleep, flashbacks and irritability, much like the person who lived through it. It's different from burnout, which comes from workload.",
      },
      {
        q: "How should staff be supported after a restraint?",
        a: "Check they're physically OK, give them a few minutes to calm down before going back to the ward, and follow up in the days after. Recess gives them a 10-minute session they can use straight away.",
      },
      {
        q: "Isn't this just another wellbeing app?",
        a: "No. Wellbeing apps teach general relaxation. Recess is built for people exposed to trauma at work. It works on the body and adapts to how the person is feeling right now.",
      },
      sessionStop,
      setupFaq("services"),
    ],
    closeHeading: "Your services can't run on staff who are running on empty",
    closeText:
      "In 30 minutes, we'll show you where strain is building and what to put in place before the next serious incident.",
  },
  {
    slug: "social-work-child-protection",
    name: "Social Work & Child Protection",
    shortName: "Social work",
    audience: "Children's services, child welfare and safeguarding teams",
    seo: {
      title: "Secondary Trauma Support for Social Workers | Recess",
      description:
        "Child protection teams carry the worst of what happens to children. Recess gives social workers 10 minutes to reset in the day. Book a free strategy call.",
      primary: "secondary trauma in social workers",
      secondary: [
        "vicarious trauma in child protection",
        "social worker burnout",
        "child welfare staff wellbeing",
        "supporting social workers after a child death",
      ],
    },
    h1: "Secondary trauma support for social workers and child protection teams",
    intro:
      "Child protection workers hear, read and see what happens to children at their worst, every working day. Over time this causes secondary trauma: stress symptoms like those of the person who went through it. Recess, emotional infrastructure for frontline workers, gives social workers a 10-minute way to reset between visits and case notes, and shows leaders where strain is building before people go off sick or leave.",
    heroUnder: "30 minutes with someone from our team. You'll leave knowing where strain is building in your teams.",
    image: {
      src: "/images/industries/social-work.png",
      alt: "A social worker sitting in her parked car between home visits with a case folder beside her",
      caption: "Ten minutes in the car, before the next visit.",
    },
    accent: "peach",
    moments: [
      "A social worker removes a child from home in the morning and writes up three other cases in the afternoon",
      "Someone reads a case file full of abuse, then goes home to put their own children to bed",
      "A team manager carries every serious case in their head, all the time",
      "Your experienced social workers move to agency work, then leave social work altogether",
    ],
    momentsClose: "They hold it together for the family in front of them. Then they get home and can't switch off.",
    statsHeading: "Why is social worker burnout so high?",
    stats: [
      {
        value: "Over half",
        label: "of 992 US child welfare workers surveyed had signs of secondary trauma in the previous seven days",
        source: "Quality Improvement Center for Workforce Development, a US research centre, 2023",
      },
      {
        value: "3.5%",
        label: "sickness absence among children's social workers in England, the joint highest on record",
        source: "Department for Education, 2025",
      },
      {
        value: "5,400",
        label: "agency children's social workers were still relied on by English councils in September 2025",
        source: "Department for Education, 2025",
      },
    ],
    gapHeading: "Why your current support isn't reaching social workers",
    gap: "Supervision matters, but it happens monthly, not after the home visit that went wrong. Counselling phone lines wait for someone to call, and people in caring jobs rarely do. Recess gives social workers support at the moment it's needed: 10 minutes between visits, without having to talk through the case again.",
    howHeading: "How Recess supports social workers",
    steps: [
      {
        title: step1,
        text: "We'll look at your teams, your caseloads and how you support staff after serious incidents now.",
      },
      { title: step2, text: "Staff answer a 3-minute check-in, and you see which teams are struggling most." },
      {
        title: "Give staff a reset between visits.",
        text: "Social workers open Recess for a 10-minute guided session using eye movements, sounds and taps that calm the body. Managers get the same plan after child deaths, serious incidents and threats to staff.",
      },
    ],
    privacyLead: "Managers see how the team is doing overall.",
    caseHeading: "The business case for supporting social workers",
    caseItems: [
      {
        title: "What one leaver costs",
        figure: "£12,000",
        figureNote: "to replace one trained nurse in the NHS, a benchmark. Social work adds agency cover on top.",
        text: "Each social worker who leaves means recruitment, a long induction and agency cover, which costs more and stays for less time. As a benchmark from healthcare, NHS analysis puts the cost of replacing one trained nurse at up to £12,000. We'll work out your number with you on the call.",
      },
      {
        title: "What the rules say",
        text: "In England, Ofsted (the inspector for children's services) inspects children's services, and every employer must protect staff from work-related stress under health and safety law.",
      },
      {
        title: "Why it matters for children",
        text: "Every time a social worker leaves, children have to start again with someone new.",
      },
    ],
    caseCta: "Get the business case for children's services",
    faqHeading: "Questions social work leaders ask",
    faqs: [
      {
        q: "What's the difference between secondary trauma and burnout?",
        a: "Secondary trauma comes from hearing about or seeing other people's trauma, and can feel like the trauma happened to you. Burnout comes from too much work for too long. Social workers often have both, and each needs a different response.",
      },
      {
        q: "How can we support social workers after a child death?",
        a: "Give them time and a way to calm down straight away, then check in over the following weeks. Recess gives them a 10-minute session they can use the same day.",
      },
      {
        q: "Does Recess replace supervision?",
        a: "No. It works alongside supervision and covers the weeks in between.",
      },
      sessionStop,
      setupFaq("teams"),
    ],
    closeHeading: "Your next agency post is already being created",
    closeText:
      "It started with the case your social worker couldn't put down. In 30 minutes, we'll show you where secondary trauma is building in your teams.",
  },
  {
    slug: "education",
    name: "Education",
    shortName: "Education",
    audience: "Schools, academy trusts and school districts",
    seo: {
      title: "School Staff Wellbeing & Teacher Burnout Support | Recess",
      description:
        "Teachers now carry pupils' crises as well as their learning. Recess gives school staff 10 minutes to reset in the day. Book a free strategy call.",
      primary: "school staff wellbeing",
      secondary: [
        "teacher burnout",
        "supporting teachers after a safeguarding disclosure",
        "teacher retention",
        "school staff mental health",
      ],
    },
    h1: "School staff wellbeing, for the part of the job nobody trained them for",
    intro:
      "Teachers and school staff now deal with disclosures of abuse, violent incidents and pupils in crisis, as well as teaching. It builds up, and it's pushing good people out of the profession. Recess, emotional infrastructure for frontline workers, gives school staff a 10-minute way to reset during the school day, and shows leaders where strain is building before people go off sick or leave.",
    heroUnder: "30 minutes with someone from our team. You'll leave knowing where strain is building across your schools.",
    image: {
      src: "/images/industries/education.jpg",
      alt: "A teacher in a classroom with pupils",
      caption: "Ten minutes in a free period, before the next class.",
    },
    accent: "butter",
    moments: [
      "A pupil tells a teacher about abuse at 10am. The teacher reports it, then teaches the next lesson",
      "A class is cleared after a pupil turns violent, and the teaching assistant who got hurt is back the next day",
      "Your best head of year spends evenings answering messages about families in crisis",
      "Good teachers leave in July and say they've \"got nothing left\"",
    ],
    momentsClose: "They hold it together for the class. Then they get home and can't switch off.",
    statsHeading: "Why are teachers burning out?",
    stats: [
      {
        value: "76%",
        label: "of UK education staff say they feel stressed",
        source: "Teacher Wellbeing Index 2025, from the charity Education Support",
      },
      {
        value: "29%",
        label: "have actively tried to leave or change their role because of their mental health and wellbeing",
        source: "Teacher Wellbeing Index 2025",
      },
      {
        value: "Lowest",
        label: "level of staff wellbeing since the index began in 2019",
        source: "Teacher Wellbeing Index 2025",
      },
    ],
    gapHeading: "Why your current support isn't reaching teachers",
    gap: "Most schools offer a wellbeing day, a counselling phone line and maybe a meditation app. Those help with everyday stress. They don't help the teacher who has just heard a disclosure and has 30 pupils waiting. Recess is built for that moment: 10 minutes, in a free period or the car park, without having to talk about it.",
    howHeading: "How Recess supports school staff",
    steps: [
      { title: step1, text: "We'll talk through your schools, recent incidents and how staff are supported afterwards now." },
      { title: step2, text: "Staff answer a 3-minute check-in, and you see which schools and teams are struggling most." },
      {
        title: "Give staff a reset in the school day.",
        text: "Staff open Recess for a 10-minute guided session using eye movements, sounds and taps that calm the body. Leaders get the same plan after disclosures, violent incidents and serious events.",
      },
    ],
    privacyLead: "Leaders see how the team is doing overall.",
    caseHeading: "The business case for supporting school staff",
    caseItems: [
      {
        title: "Who's close to leaving",
        figure: "29%",
        figureNote:
          "of UK education staff have tried to leave or change role because of their mental health (Teacher Wellbeing Index 2025). Each one means supply cover and recruitment.",
        text: "A teacher who leaves mid-year means supply cover, recruitment and training a replacement, and pupils lose the adult they trusted. We'll work out your number with you on the call.",
      },
      {
        title: "What the rules say",
        text: "Schools have the same legal duty as any employer to protect staff from work-related stress (Health and Safety Executive, the UK's workplace safety regulator).",
      },
      {
        title: "Why it matters for pupils",
        text: "When staff stay, classrooms are calmer and pupils keep the adults they trust.",
      },
    ],
    caseCta: "Get the business case for schools",
    faqHeading: "Questions school leaders ask",
    faqs: [
      {
        q: "How can schools support teachers after a safeguarding disclosure?",
        a: "Make sure the teacher gets a few minutes and a way to calm down before going back to the class, then check in later that week. Recess gives them a 10-minute session they can use straight away.",
      },
      {
        q: "Isn't this just another wellbeing programme?",
        a: "No. Wellbeing programmes help with general stress. Recess is built for staff who deal with other people's trauma, which is now part of everyday school life.",
      },
      {
        q: "Will it add to teachers' workload?",
        a: "It takes 10 minutes, whenever staff choose to use it.",
      },
      sessionStop,
      setupFaq("schools and trusts"),
    ],
    closeHeading: "July is when they leave. Now is when they decide.",
    closeText: "In 30 minutes, we'll show you where strain is building across your schools and what to do before the summer.",
  },
  {
    slug: "emergency-services",
    name: "Emergency Services",
    shortName: "Emergency services",
    audience: "Police, fire and rescue, ambulance and 999/911 control rooms",
    seo: {
      title: "First Responder Mental Health & Wellbeing | Recess",
      description:
        "Police, fire crews, paramedics and call handlers carry hard calls home. Recess gives them 10 minutes to reset between calls. Book a free strategy call.",
      primary: "first responder mental health",
      secondary: [
        "police officer wellbeing",
        "paramedic mental health support",
        "support after a traumatic call",
        "999 and 911 call handler stress",
        "first responder PTSD",
      ],
    },
    h1: "First responder mental health support, for the calls that don't leave you",
    intro:
      "Police officers, firefighters, paramedics and call handlers see death, violence and injured children as part of the job, and it builds up call after call. Recess, emotional infrastructure for frontline workers, gives responders a 10-minute way to reset between calls, and shows leaders where strain is building before people go off long-term sick.",
    heroUnder: "30 minutes with someone from our team. You'll leave knowing where strain is building across your teams.",
    image: {
      src: "/images/industries/public-safety.jpg",
      alt: "Emergency responders at work",
      caption: "Ten minutes between calls.",
    },
    accent: "rose",
    moments: [
      "A crew attends a child's death, cleans the vehicle and takes the next call",
      "A call handler stays on the line through someone's last minutes, then answers the next 999 or 911 call and never finds out how it ended",
      "Your most experienced officer starts taking sick days after night shifts",
      "Your peer supporters are stretched thin, and people only get support after the \"big\" incidents",
    ],
    momentsClose: "They hold it together on the job. Then they get home and can't come down.",
    statsHeading: "How common are mental health problems in first responders?",
    stats: [
      {
        value: "30%",
        label: "of first responders experience depression or post-traumatic stress, compared with 20% of the general population",
        source: "US federal estimates, reported by the University of Minnesota",
      },
      {
        value: "4.6%",
        label: "of police officers in England and Wales were on long-term absence in March 2026, up from 4.3% a year earlier (all reasons, not only mental health)",
        source: "Home Office, 2026",
      },
      {
        value: "Top risk",
        label: "Police officers are among the workers most at risk of violence at work",
        source: "Health and Safety Executive, the UK's workplace safety regulator",
      },
    ],
    gapHeading: "Why your current support isn't reaching responders",
    gap: "Peer support schemes are valuable. Examples include TRiM in the UK (short for trauma risk management) and critical incident stress teams in the US. But they're built around major incidents. Most of the damage comes from the everyday bad calls in between, which never trigger a referral. Recess gives responders something to do in the 10 minutes after a call: a guided reset for the body, with no forms and nobody to tell.",
    howHeading: "How Recess supports first responders",
    steps: [
      { title: step1, text: "We'll look at your stations or teams, the calls they deal with and the support you have now." },
      { title: step2, text: "Staff answer a 3-minute check-in, and you see which teams and shifts are struggling most." },
      {
        title: "Give responders a reset after every hard call.",
        text: "Staff open Recess for a 10-minute guided session using eye movements, sounds and taps that calm the body. Supervisors get the same plan after serious incidents, alongside your peer support.",
      },
    ],
    privacyLead: "Leaders see how the team is doing overall.",
    caseHeading: "The business case for supporting first responders",
    caseItems: [
      {
        title: "What one leaver costs",
        figure: "£12,000",
        figureNote: "to replace one trained nurse in the NHS, a benchmark. Responders take years longer to train.",
        text: "Experienced officers, paramedics and firefighters take years to train. As a benchmark from healthcare, replacing one trained nurse costs up to £12,000 in the NHS and about $60,090 in a US hospital. We'll work out your number with you on the call.",
      },
      {
        title: "What the rules say",
        text: "In the UK, employers have a legal duty to protect staff from stress and violence at work (Health and Safety Executive). In the US and Canada, most agencies run peer support or critical incident programmes, and Recess fits alongside them.",
      },
      {
        title: "Why it matters for the public",
        text: "Steadier responders make better decisions under pressure.",
      },
    ],
    caseCta: "Get the business case for emergency services",
    faqHeading: "Questions emergency service leaders ask",
    faqs: [
      {
        q: "How can first responders decompress after a bad call?",
        a: "Give the body a way to calm down before the next call. A few minutes of guided eye movements and breathing can bring stress down quickly. Recess gives responders a 10-minute session built for exactly this.",
      },
      {
        q: "Does Recess replace our peer support or TRiM?",
        a: "No. Peer support responds to major incidents. Recess covers the everyday calls in between, and can show you which teams might need peer support sooner.",
      },
      {
        q: "Will officers trust it?",
        a: "Leaders only see overall team trends, never who used it or what they shared.",
      },
      sessionStop,
      setupFaq("services"),
    ],
    closeHeading: "The calls won't stop. The build-up can.",
    closeText: "In 30 minutes, we'll show you where strain is building across your teams and what to put in place first.",
  },
  {
    slug: "prisons-probation",
    name: "Prisons & Probation",
    shortName: "Prisons & probation",
    audience: "Prisons, correctional facilities and probation services",
    seo: {
      title: "Prison Officer Mental Health & Wellbeing | Recess",
      description:
        "Prison and probation staff live with threat, assaults and deaths in custody. Recess gives them 10 minutes to reset on shift. Book a free strategy call.",
      primary: "prison officer mental health",
      secondary: [
        "correctional officer mental health",
        "support for prison staff after an assault",
        "probation officer burnout",
        "correctional officer PTSD",
      ],
    },
    h1: "Prison officer mental health support, for staff who never get to switch off",
    intro:
      "Prison and probation staff work under constant threat. They deal with assaults, self-harm and deaths in custody, and stay on high alert long after they've gone home. Recess, emotional infrastructure for frontline workers, gives officers a 10-minute way to reset during the working day, and shows governors and managers where strain is building before people go off sick or leave.",
    heroUnder: "30 minutes with someone from our team. You'll leave knowing where strain is building in your prison.",
    image: {
      src: "/images/industries/prisons.png",
      alt: "A prison officer standing by his car in the staff car park at the end of a shift",
      caption: "The minutes in the car park, before the drive home.",
    },
    accent: "sky",
    moments: [
      "An officer is assaulted on the landing, sees the nurse, and finishes the shift because there's no one to cover",
      "Someone cuts down a prisoner who has tried to take their own life, then does the paperwork",
      "Officers sit with their back to the wall in restaurants and can't explain why",
      "New recruits leave within a year, and experienced staff run every wing short",
    ],
    momentsClose: "They stay on alert for twelve hours. Then they get home and can't switch off.",
    statsHeading: "How bad is it for prison staff?",
    stats: [
      {
        value: "9,481",
        label: "assaults on prison staff in England and Wales in the 12 months to June 2026, or 110 for every 1,000 prisoners",
        source: "Ministry of Justice, 2026",
      },
      {
        value: "27%",
        label: "of US prison and corrections staff had symptoms of post-traumatic stress in the past month, rising to 31% among officers",
        source: "National study of 3,599 corrections staff",
      },
      {
        value: "10%",
        label: "average fall in US prison and probation staff numbers between 2019 and 2022",
        source: "Criminal Justice and Behavior, 2025",
      },
    ],
    gapHeading: "Why your current support isn't reaching officers",
    gap: "Prison staff can usually call a counselling line, and get peer support after serious incidents. But where showing strain feels risky, few people use either until they're already off sick. Recess is private, takes 10 minutes and works on the body. Nobody has to know. It fits a break on the wing or the minutes in the car park before the drive home.",
    howHeading: "How Recess supports prison and probation staff",
    steps: [
      { title: step1, text: "We'll look at your prison or region, your incidents and how staff are supported now." },
      { title: step2, text: "Staff answer a 3-minute check-in, and you see which wings and teams are struggling most." },
      {
        title: "Give staff a reset every shift.",
        text: "Officers open Recess for a 10-minute guided session using eye movements, sounds and taps that calm the body, after hard moments or before the drive home. Managers get the same plan after assaults, deaths in custody and serious incidents.",
      },
    ],
    privacyLead: "Managers see how the team is doing overall.",
    caseHeading: "The business case for supporting prison staff",
    caseItems: [
      {
        title: "What one leaver costs",
        figure: "£12,000",
        figureNote: "to replace one trained nurse in the NHS, a benchmark. Add sick leave after assaults and overtime.",
        text: "Sick leave after assaults, overtime to cover gaps, and constant recruitment. As a benchmark from healthcare, replacing one trained nurse costs up to £12,000 in the NHS and about $60,090 in a US hospital. We'll work out your number with you on the call.",
      },
      {
        title: "What the rules say",
        text: "UK employers have a legal duty to protect staff from violence at work (Health and Safety Executive), and the independent prisons inspector reports on safety for staff and prisoners.",
      },
      {
        title: "Why it matters for safety",
        text: "Steady staffing means calmer wings, and calmer wings mean fewer assaults.",
      },
    ],
    caseCta: "Get the business case for prisons and probation",
    faqHeading: "Questions prison leaders ask",
    faqs: [
      {
        q: "How common is post-traumatic stress in prison officers?",
        a: "Common. A national US study found 27% of corrections staff had symptoms in the past month, and 31% of officers.",
      },
      {
        q: "How should prison staff be supported after an assault?",
        a: "Medical care first. Then a way to calm down before going back on the wing, and follow-up in the days after. Recess gives officers a 10-minute session they can use straight away.",
      },
      {
        q: "Does it work for probation staff?",
        a: "Yes. Probation officers carry difficult cases and risk decisions, and can use Recess between appointments.",
      },
      sessionStop,
      setupFaq("prisons and probation services"),
    ],
    closeHeading: "Every assault leaves more than one injury",
    closeText: "In 30 minutes, we'll show you where strain is building in your prison and what to put in place first.",
  },
  {
    slug: "humanitarian-ngo",
    name: "Humanitarian & NGO Field Teams",
    shortName: "Humanitarian & NGO",
    audience: "Humanitarian agencies, NGOs and charities with field teams",
    seo: {
      title: "Aid Worker Mental Health Support for NGOs | Recess",
      description:
        "Aid workers face disaster, conflict and loss far from support. Recess gives field teams 10 minutes to reset, even offline. Book a free strategy call.",
      primary: "aid worker mental health",
      secondary: [
        "humanitarian staff wellbeing",
        "NGO duty of care",
        "staff care for humanitarian organisations",
        "support for national staff",
      ],
    },
    h1: "Aid worker mental health support, wherever your teams are",
    intro:
      "Humanitarian and charity field staff witness disaster, conflict and loss, often far from home and far from help. Local staff often carry the most and get the least support. Recess, emotional infrastructure for frontline workers, gives field teams a 10-minute way to reset after hard days, even with poor signal, and shows staff care leads where strain is building across countries.",
    heroUnder: "30 minutes with someone from our team. You'll leave knowing how to reach every field team.",
    image: {
      src: "/images/industries/humanitarian.png",
      alt: "A local aid worker taking a quiet moment at a field distribution site in the late afternoon",
      caption: "On her own phone, even with poor signal.",
    },
    accent: "peach",
    moments: [
      "A food distribution goes wrong, and the team spends the evening replaying it with no one to talk to",
      "Local staff work through a crisis in their own community, then go home to it",
      "Your staff counsellor covers four countries on video calls across time zones",
      "Experienced field staff come home from a posting and resign within three months",
    ],
    momentsClose: "They hold it together for the people they're there to help. Then they lie awake.",
    statsHeading: "How common are mental health problems in aid workers?",
    stats: [
      {
        value: "24%",
        label: "of aid workers in a South Sudan study had signs of post-traumatic stress, with 39% showing depression and 38% anxiety",
        source: "Study of aid workers in South Sudan",
      },
      {
        value: "Support works",
        label: "Local aid workers in Sri Lanka who felt well supported by their organisation were much less likely to have depression or post-traumatic stress",
        source: "Study of local aid workers in Sri Lanka",
      },
      {
        value: "92%",
        label: "of aid workers in the field are local staff",
        source: "Review of research on local humanitarian staff",
      },
    ],
    gapHeading: "Why your current support isn't reaching field teams",
    gap: "Staff counsellors and rest-and-recovery policies matter. But one counsellor can't reach every team in every country, and local staff are often left out of support built for international staff. Recess reaches everyone on their own phone, in 10 minutes, with no counsellor needed on the call.",
    howHeading: "How Recess supports humanitarian teams",
    steps: [
      { title: step1, text: "We'll look at your country programmes, how you support staff now and where the gaps are." },
      {
        title: step2,
        text: "Staff answer a 3-minute check-in, and you see which countries and teams are struggling most, local and international staff alike.",
      },
      {
        title: "Give staff a reset in the field.",
        text: "Staff open Recess for a 10-minute guided session using eye movements, sounds and taps that calm the body. Managers get the same plan after serious incidents.",
      },
    ],
    privacyLead: "Staff care leads see how teams are doing overall.",
    extraNote: SHARED.languages,
    caseHeading: "The business case for supporting aid workers",
    caseItems: [
      {
        title: "What the field costs your people",
        figure: "24%",
        figureNote:
          "of aid workers in a South Sudan study had signs of post-traumatic stress. Each leaver means new recruitment, security training and lost community trust.",
        text: "Recruitment, security and safety training, and lost relationships with the communities you serve. We'll work out your number with you on the call.",
      },
      {
        title: "What the standards say",
        text: "ISO 45003, the international standard for looking after mental health at work, expects organisations to manage risks like these. Donors increasingly ask how you meet your duty of care to staff.",
      },
      {
        title: "Why it matters",
        text: "In the research above, staff who felt well supported by their organisation had far fewer signs of depression and post-traumatic stress.",
      },
    ],
    caseCta: "Get the business case for NGOs",
    faqHeading: "Questions NGO leaders ask",
    faqs: [
      {
        q: "How common are mental health problems in aid workers?",
        a: "Very common. A 2024 review of the research concluded that mental ill-health is common among humanitarian aid workers and makes it harder to keep staff.",
      },
      {
        q: "Does Recess work for local staff?",
        a: "Yes. Everyone can use it on their own phone, wherever they're based. Other languages are available on request.",
      },
      {
        q: "Does it work without internet?",
        a: "Yes. Low-bandwidth and offline versions are available.",
      },
      sessionStop,
      setupFaq("organisations"),
    ],
    closeHeading: "Your duty of care doesn't end at the airport",
    closeText: "In 30 minutes, we'll show you how to reach every field team, local and international.",
  },
]

export function getIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug)
}

export const INDUSTRY_NAV = INDUSTRIES.map((i) => ({ label: i.name, href: `/industries/${i.slug}` }))
