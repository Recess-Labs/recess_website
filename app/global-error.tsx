"use client"

import type { CSSProperties } from "react"

// Inline styles on purpose: this page replaces the root layout, and importing
// globals.css here as well creates a second stylesheet graph that breaks
// Turbopack CSS hot reload ("No link element found for chunk").
const colors = {
  navy: "#29285D",
  lavender: "#EEE8F6",
  white: "#FFFFFF",
  muted: "#777698",
  border: "#E8E0EC",
}

const fontStack =
  'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'

const buttonBase: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  borderRadius: 9999,
  padding: "12px 24px",
  fontSize: 14,
  fontWeight: 600,
  fontFamily: fontStack,
  textDecoration: "none",
  cursor: "pointer",
}

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en" style={{ background: colors.white }}>
      <body style={{ margin: 0, fontFamily: fontStack, color: colors.navy, WebkitFontSmoothing: "antialiased" }}>
        <main
          style={{
            display: "flex",
            minHeight: "100vh",
            flexDirection: "column",
            justifyContent: "center",
            background: colors.lavender,
            padding: "48px 24px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ maxWidth: 640, margin: "0 auto", width: "100%", display: "flex", flexDirection: "column", gap: 20 }}>
            <p
              style={{
                margin: 0,
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: colors.muted,
              }}
            >
              Something went wrong
            </p>
            <h1 style={{ margin: 0, fontSize: "clamp(2rem, 5vw, 3rem)", lineHeight: 1.1, fontWeight: 700 }}>
              We hit a bump on our side.
            </h1>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: colors.muted }}>
              {"The site couldn't load properly. Try again, or head back to the homepage."}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
              <a href="/" style={{ ...buttonBase, background: colors.navy, color: colors.white, border: `1px solid ${colors.navy}` }}>
                Back to homepage
              </a>
              <button
                type="button"
                onClick={reset}
                style={{ ...buttonBase, background: colors.white, color: colors.navy, border: `1px solid ${colors.border}` }}
              >
                Try again
              </button>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
