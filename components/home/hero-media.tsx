import { CheckinDemo } from "@/components/home/checkin-demo"
import { HOME_MEDIA } from "@/lib/home-media"

/** Real app footage once a link is set in lib/home-media.ts; until then the interactive check-in. */
export function HeroMedia() {
  if (!HOME_MEDIA.heroVideo) return <CheckinDemo />

  return (
    <figure className="mx-auto flex w-full max-w-sm flex-col items-center gap-4">
      <div className="w-full max-w-[19rem] rounded-[2.75rem] bg-foreground p-2.5 shadow-[0_30px_60px_-20px_rgba(41,40,93,0.45)]">
        <video
          src={HOME_MEDIA.heroVideo}
          poster={HOME_MEDIA.heroPoster || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={HOME_MEDIA.heroCaption}
          className="aspect-[9/19] w-full rounded-[2.25rem] bg-background object-cover"
        />
      </div>
      <figcaption className="text-center text-sm leading-relaxed text-muted-foreground">{HOME_MEDIA.heroCaption}</figcaption>
    </figure>
  )
}
