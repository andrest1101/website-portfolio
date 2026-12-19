# Andre Robert Silitonga — Personal Portfolio

Personal portfolio website for Andre Robert Silitonga, a Mechatronics Engineering student and software developer based in Batam, Indonesia.

The project is a statically rendered Next.js App Router site with typed TypeScript content, a custom editorial design system, light/dark themes, English/Indonesian content, and no CMS or database in v1.

## Tech Stack

- Next.js 16 (App Router, Cache Components, Partial Prefetching)
- React 19 + TypeScript (strict)
- Tailwind CSS v4 (CSS-first configuration, Turbopack loader)
- shadcn/ui (Radix base) for accessible primitives
- next-intl for English/Indonesian locale routing and messages
- A small custom theme provider for light, dark, and system themes
- lucide-react for icons
- pnpm 12

## Requirements

- Node.js 24 LTS (see `.nvmrc`)
- pnpm 12 (see `packageManager` in `package.json`)

## Getting Started

```bash
pnpm install
cp .env.example .env.local   # optional for local development
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

On PowerShell, copy the env file with:

```powershell
Copy-Item .env.example .env.local
```

## Scripts

| Script                | Description                                                    |
| --------------------- | -------------------------------------------------------------- |
| `pnpm dev`            | Start the development server                                   |
| `pnpm build`          | Create a production build                                      |
| `pnpm start`          | Serve the production build                                     |
| `pnpm lint`           | Run ESLint                                                     |
| `pnpm typecheck`      | Generate Next.js route types and run the TypeScript compiler   |
| `pnpm format`         | Format the codebase with Prettier                              |
| `pnpm format:check`   | Check formatting without writing                               |

## Environment Variables

Copy `.env.example` to `.env.local` for local overrides. Never commit `.env.local`.

- `NEXT_PUBLIC_SITE_URL` — public production URL used for canonical URLs, metadata, sitemap, and robots. Falls back to `http://localhost:3000` when missing.
- `NEXT_PUBLIC_ENABLE_ANALYTICS` — set to `true` only after deployment to load Vercel Analytics and Speed Insights.
- `RESEND_API_KEY`, `CONTACT_TO_EMAIL` — reserved for the v1.1 contact form; not used in v1.

## Project Structure

```text
content/                  Typed content modules per locale (en/, id/, imported via @content/*)
messages/                 UI translations (en.json, id.json)
src/app/[locale]/         Localized routes, layouts, metadata
src/i18n/                 Locale routing, request config, navigation, client messages
src/components/           Layout, section, project, certificate, and UI components
src/lib/                  Site configuration and shared utilities
src/types/                Content and domain types
public/                   Images, certificates, and CV assets (added when supplied)
```

## Languages

English is served at `/` and Indonesian at `/id`. The switcher in the header, mobile menu, and footer keeps the current page and hash. Owner content lives in parallel `content/en` and `content/id` bundles; UI strings live in `messages/`.

Planning and specification documents live at the repository root:

- `PRD.md` — product requirements
- `UIUX.md` — design system and UX specification
- `TECH_STACK.md` — technical decisions and conventions
- `CONTENT.md` — source of truth for personal content and missing inputs
- `TASKS.md` — phased implementation roadmap
- `AGENTS.md` — working rules for AI agents and contributors

## Content Status

Personal details and project facts must be verified by the owner before public launch. Fields marked `[NEEDS INPUT]` in `CONTENT.md` are intentionally not rendered with invented values. Sections without verified content render an honest empty state or are omitted.

## Quality Checks

Run before considering any phase complete:

```bash
pnpm lint
pnpm typecheck
pnpm build
```
