/**
 * Paste hosted video URLs here (MP4 or WebM, e.g. a Vercel Blob or CDN link).
 * While a value is empty, the page shows the built-in fallback instead.
 */
export const HOME_MEDIA = {
  /** Hero: a short muted loop of the real app (face scan, check-in, reset). */
  heroVideo: "",
  heroPoster: "",
  heroCaption: "The Recess app: check-in, face scan and reset",

  /** "Still wired": the 40-second film, played inline with sound controls. */
  stillWiredVideo: "",
  stillWiredPoster: "",
  /** Optional WebVTT captions file for the film. */
  stillWiredCaptions: "",
} as const
