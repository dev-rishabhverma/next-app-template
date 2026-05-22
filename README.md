# Next App Template

A simple Next.js 15 starter template for projects that need strong defaults
without auth, database, payments, i18n, or product-specific scaffolding.

## Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- next-themes dark mode
- T3 env with Zod validation
- Prettier with Tailwind class sorting
- ESLint with Next, TypeScript, accessibility, import sorting, and JSON rules
- Husky, lint-staged, and Commitlint
- Playwright smoke testing (runs in CI)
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
pnpm analyze
pnpm format
pnpm lint
pnpm typecheck
pnpm e2e
pnpm e2e:ui
```

`pnpm check` runs formatting, linting, type checking, and a production build.

`pnpm analyze` builds with the bundle analyzer enabled.

## Environment

`.env.example` contains the only required starter variable:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Development defaults to `http://localhost:3000` when unset. **Production builds
require a public URL** — the build fails if `NEXT_PUBLIC_APP_URL` is missing or
points at localhost. Set it in your deployment platform so sitemap, robots,
metadata, and social previews use the correct origin.

## Docker

Build and run with a public app URL:

```bash
docker build --build-arg NEXT_PUBLIC_APP_URL=https://your-domain.com -t next-app-template .
docker run -p 3000:3000 next-app-template
```

## GitHub Template Setup

After pushing this repository to GitHub, enable **Settings → General → Template
repository** so new apps can be created from it.
