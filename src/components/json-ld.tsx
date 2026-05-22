import { env } from "@/env"
import { siteConfig } from "@/lib/site"

export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.name,
        description: siteConfig.description,
        url: env.NEXT_PUBLIC_APP_URL,
      },
      {
        "@type": "Organization",
        name: siteConfig.name,
        url: env.NEXT_PUBLIC_APP_URL,
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
