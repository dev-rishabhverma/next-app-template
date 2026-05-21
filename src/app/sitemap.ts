import type { MetadataRoute } from "next"

import { env } from "@/env"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      changeFrequency: "monthly",
      lastModified: new Date(),
      priority: 1,
      url: env.NEXT_PUBLIC_APP_URL,
    },
  ]
}
