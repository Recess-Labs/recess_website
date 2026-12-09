import { ImageResponse } from "next/og"

export const alt = "Recess: emotional infrastructure for frontline workers"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#FDF0ED",
          color: "#29285D",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, color: "#8D7AA0" }}>
          <div style={{ width: 22, height: 22, borderRadius: 999, background: "#8D7AA0" }} />
          recess
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Your staff carry other people&apos;s worst days home.
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#8D7AA0" }}>
            Recess helps them put it down.
          </div>
        </div>
        <div style={{ fontSize: 30, color: "#29285D", opacity: 0.75 }}>
          Emotional infrastructure for frontline workers · withrecess.com
        </div>
      </div>
    ),
    size,
  )
}
