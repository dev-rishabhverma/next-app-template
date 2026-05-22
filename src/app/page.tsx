import Image from "next/image"

import { ThemeToggle } from "@/components/theme-toggle"

const features = [
  "Next.js 15 App Router",
  "React 19 and TypeScript",
  "Tailwind CSS 4",
  "Prettier, ESLint, Husky, and Commitlint",
  "T3 env with Zod validation",
  "Playwright smoke testing",
]

export default function Home() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-5xl flex-col px-6 py-6 sm:px-8 lg:px-10">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Image
            alt="Next App Template logo"
            className="dark:invert"
            height={32}
            priority
            src="/logo.svg"
            width={32}
          />
          <p className="text-muted-foreground text-sm font-medium">
            next-app-template
          </p>
        </div>
        <ThemeToggle />
      </header>

      <section className="flex flex-1 flex-col justify-center gap-10 py-16">
        <div className="max-w-3xl space-y-6">
          <p className="text-muted-foreground text-sm font-medium">
            Simple Next.js starter
          </p>
          <h1 className="font-heading text-4xl font-semibold text-balance sm:text-5xl">
            A clean baseline for production-minded Next.js apps.
          </h1>
          <p className="text-muted-foreground max-w-2xl text-base leading-7 sm:text-lg">
            Start with the boring pieces already wired: App Router, Tailwind,
            typed env vars, formatting, linting, git hooks, CI, and e2e smoke
            testing.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors"
              href="https://nextjs.org/docs"
              rel="noopener noreferrer"
              target="_blank"
            >
              Next.js docs
            </a>
            <a
              className="hover:bg-muted inline-flex h-10 items-center justify-center rounded-md border px-4 text-sm font-medium transition-colors"
              href="https://tailwindcss.com/docs"
              rel="noopener noreferrer"
              target="_blank"
            >
              Tailwind docs
            </a>
          </div>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(feature => (
            <li
              key={feature}
              className="bg-card text-card-foreground rounded-md border px-4 py-3 text-sm"
            >
              {feature}
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
