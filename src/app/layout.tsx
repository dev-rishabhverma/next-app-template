import "./globals.css"

import type { Metadata } from "next"
import { Instrument_Sans, Space_Grotesk } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { env } from "@/env"
import { cn } from "@/lib/utils"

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
  title: {
    default: "Next App Template",
    template: "%s | Next App Template",
  },
  description:
    "A simple Next.js 15 starter template with TypeScript, Tailwind CSS 4, shadcn/ui, dark mode, env validation, and quality tooling.",
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  openGraph: {
    title: "Next App Template",
    description:
      "A simple Next.js 15 starter template with quality tooling included.",
    url: env.NEXT_PUBLIC_APP_URL,
    siteName: "Next App Template",
    type: "website",
  },
  robots: {
    follow: true,
    index: true,
  },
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
      className={cn(instrumentSans.variable, spaceGroteskHeading.variable)}
    >
      <body className="bg-background text-foreground min-h-svh font-sans antialiased">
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
