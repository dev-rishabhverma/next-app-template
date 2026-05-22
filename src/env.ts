import { createEnv } from "@t3-oss/env-nextjs"
import { z } from "zod"

const isProduction = process.env.NODE_ENV === "production"

function isLocalhostUrl(url: string) {
  try {
    const { hostname } = new URL(url)
    return hostname === "localhost" || hostname === "127.0.0.1"
  } catch {
    return false
  }
}

const publicAppUrlSchema = z
  .string()
  .url()
  .superRefine((url, ctx) => {
    if (isProduction && isLocalhostUrl(url)) {
      ctx.addIssue({
        code: "custom",
        message:
          "NEXT_PUBLIC_APP_URL must be set to a public URL in production (not localhost)",
      })
    }
  })

export const env = createEnv({
  client: {
    NEXT_PUBLIC_APP_URL: isProduction
      ? publicAppUrlSchema
      : publicAppUrlSchema.default("http://localhost:3000"),
  },
  runtimeEnv: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
})
