<div align="center">

<h1>Andre Robert Silitonga — Personal Portfolio</h1>

<p>
  <a href="https://nextjs.org/"><img alt="Next.js 16.5.3" src="https://img.shields.io/badge/Next.js-16.5.3-000000?logo=nextdotjs&logoColor=white" /></a>
  <a href="https://react.dev/"><img alt="React 19.3.1" src="https://img.shields.io/badge/React-19.3.1-149ECA?logo=react&logoColor=white" /></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white" /></a>
  <a href="https://tailwindcss.com/"><img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white" /></a>
  <a href="https://pnpm.io/"><img alt="pnpm 12" src="https://img.shields.io/badge/pnpm-12-F69220?logo=pnpm&logoColor=white" /></a>
</p>

<p>A bilingual portfolio for <strong>Andre Robert Silitonga</strong>, a Mechatronics Engineering student and software developer based in Batam, Indonesia. It presents software projects, engineering and product-design work, creative interests, and professional background through a responsive Next.js application.</p>

</div>

## Highlights

- English and Indonesian experiences, with locale-aware navigation and metadata.
- Project collection with individual case-study pages.
- Separate Design, Art, and certificate galleries.
- Zoomable image viewers with pan and maximize/restore controls.
- Light, dark, and system themes, plus a motion preference control.
- Typed, version-controlled content; no CMS or database is required.
- Accessible dialog, keyboard, focus, and reduced-motion behavior.

## Routes

| Page | English | Indonesian |
| --- | --- | --- |
| Home | `/` | `/id` |
| Projects | `/projects` | `/id/projects` |
| Project case study | `/projects/[slug]` | `/id/projects/[slug]` |
| Certificates | `/certificates` | `/id/certificates` |
| Design | `/design` | `/id/design` |
| Art | `/art` | `/id/art` |

`/cv` serves the owner's CV as a PDF attachment when the file is available. The route currently returns an honest 404 because no CV PDF is included in the repository.

## Tech Stack

- **Next.js 16** App Router with Cache Components and Partial Prefetching
- **React 19** and **TypeScript** in strict mode
- **Tailwind CSS 4** with CSS-first configuration
- **next-intl** for English and Indonesian routing and UI messages
- **Radix UI** primitives through the project's shadcn/ui setup
- **lucide-react** icons
- **pnpm 12** package manager

## Requirements

- Node.js 24 or newer (the project targets Node.js 24; see `.nvmrc`)
- pnpm 12 (see `packageManager` in `package.json`)

## Getting Started

Install dependencies and start the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

No local environment file is required for the default development setup. If you need to override settings, copy `.env.example` to `.env.local` and edit the values for your environment:

```bash
cp .env.example .env.local
```

PowerShell:

```powershell
Copy-Item .env.example .env.local
```

For local development, set `NEXT_PUBLIC_SITE_URL` to `http://localhost:3000` rather than leaving the example production-domain placeholder in place. Never commit `.env.local` or real secrets.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Next.js development server. |
| `pnpm build` | Create an optimized production build. |
| `pnpm start` | Serve the production build locally. Run `pnpm build` first. |
| `pnpm lint` | Run ESLint. |
| `pnpm typecheck` | Generate Next.js route types and run TypeScript checks. |
| `pnpm format` | Format the repository with Prettier. |
| `pnpm format:check` | Check formatting without changing files. |

## Environment Variables

| Variable | Purpose | Default / status |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site origin used by canonical metadata, sitemap, and robots. | Falls back to `http://localhost:3000`. Set the real public origin for deployment. |
| `NEXT_PUBLIC_ENABLE_ANALYTICS` | Enables Vercel Analytics and Speed Insights when set to `true`. | `false` in `.env.example`; enable only in an appropriate deployed environment. |
| `RESEND_API_KEY` | Reserved for a future contact-form integration. | Not used by the current portfolio. |
| `CONTACT_TO_EMAIL` | Reserved destination for a future contact-form integration. | Not used by the current portfolio. |

## Project Structure

```text
content/                  Typed portfolio content and shared Art/Design data
  en/                     English owner content
  id/                     Indonesian owner content
messages/                 English and Indonesian UI translations
src/app/[locale]/         Localized pages, layouts, and metadata
src/components/           Layout, sections, galleries, project, and UI components
src/i18n/                 Locale routing and internationalization configuration
src/lib/                  Site configuration and shared utilities
src/types/                Shared content and domain types
public/images/            Profile, project, certificate, Art, and Design media
public/audio/             Owner-provided audio assets
```

Content is maintained in typed modules under `content/`; interface translations belong in `messages/`. Keep the English and Indonesian content bundles aligned, and do not invent owner details to fill missing information.

## Content and Project Documentation

Some personal or project details are still awaiting owner input. Fields marked `[NEEDS INPUT]` in `CONTENT.md` are intentionally not presented as verified facts; sections without confirmed content may be omitted or show an honest empty state.

- [`PRD.md`](PRD.md) — product requirements and scope
- [`UIUX.md`](UIUX.md) — design system and interaction guidance
- [`TECH_STACK.md`](TECH_STACK.md) — architecture and technical decisions
- [`CONTENT.md`](CONTENT.md) — content source of truth and missing inputs
- [`TASKS.md`](TASKS.md) — implementation roadmap and project status
- [`AGENTS.md`](AGENTS.md) — contributor and AI-agent working guidelines

## Quality Checks

Run the project checks before completing implementation work:

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
```
