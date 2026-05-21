# Next App Template

A simple Next.js 15 starter template for projects that need strong defaults
without auth, database, payments, i18n, or product-specific scaffolding.

## Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui preset
- next-themes dark mode
- T3 env with Zod validation
- Prettier with Tailwind class sorting
- ESLint with Next, TypeScript, accessibility, import sorting, and JSON rules
- Husky, lint-staged, and Commitlint
- Playwright smoke testing
- GitHub Actions quality workflow

## Getting Started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm check
pnpm format
pnpm lint
pnpm typecheck
pnpm e2e
pnpm e2e:ui
```

`pnpm check` runs formatting, linting, type checking, and a production build.

## Environment

`.env.example` contains the only required starter variable:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

The template provides a default value so fresh installs build immediately. Set
the variable in real deployments so sitemap, robots, and metadata URLs point at
the correct origin.

## GitHub Template Setup

After pushing this repository to GitHub, enable **Settings → General → Template
repository** so new apps can be created from it.
