import { getPublishedPosts, SITE_URL } from "@/lib/blog"
import { INDUSTRIES } from "@/lib/industries"

export const revalidate = 86400

export async function GET() {
  const posts = await getPublishedPosts()

  const body = `# Recess

> Recess is emotional infrastructure for frontline workers. It helps nurses, care staff, teachers, social workers, police, fire and EMS teams recover from trauma exposure after hard shifts, and gives leaders anonymous, team-level early warning before strain turns into sick leave or resignations.

Recess is not a general wellbeing app and does not replace an Employee Assistance Program (EAP), peer support or TRiM. It covers the gap between a hard moment at work and the next shift.

## What Recess includes

- [Frontline Ally](${SITE_URL}/solutions/frontline-ally): a 30-second anonymous end-of-shift check-in, then a precision session of about 10 minutes that adapts to the person's current state every time. Uses bilateral stimulation (guided eye movements, sounds and taps) drawn from EMDR, a trauma therapy recommended by the World Health Organization.
- [Recess Signal](${SITE_URL}/solutions/signal): anonymous team-level trends for leaders, showing which teams are carrying the most strain, with a suggested next step. Individual answers are never shown.
- [Recess Foundation](${SITE_URL}/solutions/foundation): training and one shared plan for managers on what to do after a hard incident, so staff get the same support whoever is on shift.
- [How Recess works](${SITE_URL}/how-recess-works)
- [The science behind Recess](${SITE_URL}/science)

## Who it is for

${INDUSTRIES.map((i) => `- [${i.name}](${SITE_URL}/industries/${i.slug})`).join("\n")}

## Regional sites

- [US & Canada](${SITE_URL}/)
- [United Kingdom](${SITE_URL}/uk): NHS trusts, care homes, schools, police, fire and ambulance services
- [Europe](${SITE_URL}/eu)
- [Australia & New Zealand](${SITE_URL}/anz)
- [International](${SITE_URL}/intl)

## Articles

${posts.map((p) => `- [${p.data.title}](${SITE_URL}/blog/${p.slug})${p.data.description ? `: ${p.data.description}` : ""}`).join("\n")}

## Company

- [About Recess](${SITE_URL}/about): founded by Kelz Bethel (CEO) and Lisanne Fellinger (CTO). Clinical advisor: Dr Ayelet Hirshfeld, PhD, Clinical Psychologist.
- [Talk to the team](${SITE_URL}/get-started)
- [LinkedIn](https://www.linkedin.com/company/withrecess)
- [Crunchbase](https://www.crunchbase.com/organization/recess-labs)
`

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
