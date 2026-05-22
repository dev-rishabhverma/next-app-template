import "./globals.css"

import type { Metadata, Viewport } from "next"
import { Instrument_Sans, Space_Grotesk } from "next/font/google"

import { JsonLd } from "@/components/json-ld"
import { ThemeProvider } from "@/components/theme-provider"
import { env } from "@/env"
import { siteConfig } from "@/lib/site"

const instrumentSans = Instrument_Sans({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-sans",
})

const spaceGroteskHeading = Space_Grotesk({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  description: siteConfig.description,
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  openGraph: {
    description: siteConfig.description,
    siteName: siteConfig.name,
    title: siteConfig.name,
    type: "website",
    url: env.NEXT_PUBLIC_APP_URL,
  },
  robots: {
    follow: true,
    index: true,
  },
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  twitter: {
    card: "summary_large_image",
    description: siteConfig.description,
    title: siteConfig.name,
  },
}

export const viewport: Viewport = {
  initialScale: 1,
  themeColor: [
    { color: "#ffffff", media: "(prefers-color-scheme: light)" },
    { color: "#171717", media: "(prefers-color-scheme: dark)" },
  ],
  width: "device-width",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSans.variable} ${spaceGroteskHeading.variable}`}
    >
      <body className="bg-background text-foreground min-h-svh font-sans antialiased">
        <JsonLd />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          disableTransitionOnChange
          enableSystem
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
