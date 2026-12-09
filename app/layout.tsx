import type { Metadata, Viewport } from "next"
import { Rubik, DM_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { IntercomProvider } from "@/components/intercom-provider"
import { GlobalStickyCta } from "@/components/regional/sticky-cta"
import "./globals.css"

const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik" })
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans" })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.withrecess.com"),
  title: {
    default: "Recess: Emotional Infrastructure for Frontline Workers",
    template: "%s | Recess",
  },
  description:
    "Recess helps nurses, care staff, teachers and first responders recover from trauma exposure after hard shifts, and gives leaders early, anonymous team insight.",
  applicationName: "Recess",
  openGraph: {
    type: "website",
    siteName: "Recess",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#29285D",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${rubik.variable} ${dmSans.variable} bg-background`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <IntercomProvider />
        {children}
        <GlobalStickyCta />
        <Analytics />
      </body>
    </html>
  )
}
