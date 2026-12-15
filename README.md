# Next.js Project Template

A production-minded Next.js App Router template with TypeScript, Material UI, MobX, Zod, i18n, Vitest, and native `fetch` service patterns.

This starter follows a modular folder structure inspired by the Panuka Hub codebase while keeping the implementation generic enough for new products.

## Getting Started

```bash
nvm use                    # Node 24 (.nvmrc)
yarn install
cp .env.example .env.local # set NEXT_PUBLIC_IMAGE_HOSTS for remote images
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
yarn dev          # Start the development server
yarn build        # Build for production
yarn start        # Start the production server
yarn lint         # Run ESLint
yarn type-check   # Run TypeScript without emitting files
yarn test         # Run Vitest
```

## Project Structure

```text
src/
├── app/              # Next.js app router pages, layouts, and route handlers
├── api/              # Feature-level API wrappers
├── assets/           # Static imports, images, fonts, and media helpers
├── components/       # Shared components
│   ├── styled/       # MUI styled() layout primitives
│   └── ui/           # Base UI components
├── config/           # App-wide configuration
├── constants/        # Constant values and option lists
├── features/         # Feature-first modules
├── hooks/            # Reusable React hooks
├── layouts/          # Layout components
├── lib/              # Framework/library setup and utilities
├── services/         # External service clients
├── state/            # MobX stores and state providers
├── styles/           # Theme tokens and global styling helpers
├── types/            # Shared TypeScript types (import as @/types/...)
└── utils/            # Generic utilities
```

## Import Aliases

```ts
import { AppButton } from "@components/ui/button";
import { appLinks } from "@config/app-links";
import { apiClient } from "@services/api-client";
import { useStore } from "@state/root-store";
```

## Standards

- Use TypeScript for all new code.
- Prefer feature-first modules under `src/features`.
- Keep components presentational and move logic into hooks.
- Use MobX for client state that is shared across screens.
- Fetch data in server components and keep server-only code behind `import "server-only"` (see `src/features/dashboard/server`).
- Use server actions for mutations and validate their input with Zod on the server (see `src/features/dashboard/actions`).
- Use `apiClient` with a Zod `schema` for external APIs; it handles JSON bodies, FormData, 204s and a default 15s timeout.
- Style with MUI (`sx`, `styled()` from `@mui/material/styles`). Don't add a second CSS-in-JS library.
- Read environment variables through `src/config/env.ts`, which validates them at build time.
- Persist only UI preferences in the MobX store. Never put user data or tokens in localStorage.
- Do not add React Query unless the project explicitly chooses that architecture later.
- Validate forms and payloads with Zod.
- Keep user-facing text in the translation resources.
- Centralize route paths in `src/config/app-links.ts`.
- Use base UI components before importing directly from MUI in product code.

## GitHub Template Usage

After this repository is marked as a template on GitHub, create new projects from the GitHub UI with **Use this template**, then update:

- `package.json` name and description
- `README.md` product details
- `.env.example` variables and the schema in `src/config/env.ts`
- `src/config/app-config.ts`
- `src/lib/i18n/resources.ts`
- Security headers in `next.config.ts` (tighten the CSP for your app)
- Public routes in `src/app/sitemap.ts`

## Locale

`src/proxy.ts` validates the `NEXT_LOCALE` cookie and forwards it to server code as the `x-app-locale` request header. Read it with `getRequestLocale()` from `@lib/i18n/server` (this makes that route dynamic). Add languages in `src/constants/locales.ts` and `src/lib/i18n/resources.ts`.

## Commits

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/) and are checked by commitlint in the `commit-msg` hook. The `pre-commit` hook runs lint, type-check and tests.

## Validation

Before opening a pull request, run:

```bash
yarn lint
yarn type-check
yarn test
yarn build
```
