# TECH_STACK.md — Technology & Architecture Decisions

**Project:** Andre's Personal Portfolio  
**Version:** 1.0  
**Status:** Approved for v1

All technology decisions are final for v1 unless the project owner approves a change.

Use the latest stable compatible package versions at installation time. Do not rely on outdated version numbers from model memory.

---

## 1. Core Technology

| Layer           | Technology              | Purpose                                        |
| --------------- | ----------------------- | ---------------------------------------------- |
| Framework       | Next.js App Router      | Routing, rendering, SEO, static generation     |
| Language        | TypeScript Strict       | Type safety and maintainability                |
| Styling         | Tailwind CSS v4         | Responsive design and design tokens            |
| Animation       | CSS + Web Animations API | Reveals, flips, hover, and scroll-driven effects |
| Icons           | lucide-react            | Consistent iconography                         |
| UI Primitives   | shadcn/ui               | Accessible Dialog, Sheet, and other primitives |
| Theme           | Custom ThemeProvider    | Light, dark, and system theme with a no-flash init script |
| Internationalization | next-intl          | English/Indonesian locale routing, messages, and metadata |
| Fonts           | next/font               | Optimized font loading                         |
| Package Manager | pnpm                    | Dependency management                          |
| Hosting         | Vercel                  | Deployment and preview environments            |

---

## 2. Framework Rules

### Next.js

Use App Router.

Requirements:

- Prefer Server Components.
- Use Client Components only when interaction requires them.
- Use static rendering wherever appropriate.
- Use dynamic rendering only when necessary.
- Use `generateStaticParams` for project pages.
- Use `generateMetadata` for dynamic project metadata.
- Avoid unnecessary API routes.

### TypeScript

Enable strict mode.

Rules:

- Define types for all content entities.
- Avoid `any`.
- Avoid unsafe type assertions.
- Keep content types separate from UI components.
- Use discriminated unions where they improve data safety.

### Tailwind CSS v4

Use CSS-first configuration.

- Define tokens with CSS variables and `@theme`.
- Do not copy Tailwind v3 configuration patterns unnecessarily.
- Keep custom CSS minimal.
- Use shared utility functions where appropriate.

### Motion

Prefer CSS animations and transitions. Use the Web Animations API for JavaScript-driven reveals and letter flips so React-owned DOM is never mutated outside React.

- Animate only meaningful UI elements.
- Keep components server-rendered where possible.
- Isolate interactive animation into small client components.
- Respect reduced-motion preferences, with an explicit opt-in when provided.

### Internationalization

Use `next-intl`.

- English is the default locale at `/`; Indonesian is served from `/id`.
- Every page lives under `src/app/[locale]`.
- UI text lives in `messages/en.json` and `messages/id.json`.
- Owner content lives in parallel `content/en` and `content/id` bundles behind `getContent(locale)`.
- Internal links use `LocalizedLink` so the locale prefix is preserved.
- Metadata includes a canonical URL and `hreflang` alternates for both locales.
- Never translate proper names, official certificate titles, technology names, credential IDs, URLs, or slugs.

### shadcn/ui

Use selectively.

Preferred components:

- Dialog.
- Sheet.
- Tooltip.
- Dropdown Menu, if needed.

Do not install or generate components that are not required.

---

## 3. Content Architecture

Content is stored in typed TypeScript modules.

Recommended structure:

```text
content/
├── profile.ts
├── projects.ts
├── experience.ts
├── education.ts
├── skills.ts
├── certificates.ts
└── socials.ts
```

Requirements:

- No CMS.
- No database.
- Content is version-controlled.
- UI components must not contain large hardcoded content datasets.
- Reuse project data across cards, filters, and detail pages.

### Suggested Type Models

`Project` should include:

- slug.
- title.
- summary.
- description.
- status.
- category.
- featured.
- role.
- period.
- problem.
- solution.
- contributions.
- features.
- challenges.
- results.
- stack.
- images.
- repository URL.
- live URL.
- demo URL.

`Certificate` should include:

- title.
- issuer.
- issueDate.
- credentialUrl.
- image.
- category.

`Experience` should include:

- role.
- organization.
- period.
- type.
- description.
- contributions.
- technologies.

Use optional properties for information that may not be available.

Do not invent missing values.

---

## 4. Future Blog Architecture

Blog is excluded from v1.

For v2, evaluate:

- `@next/mdx`.
- `next-mdx-remote`.
- Shiki or equivalent syntax highlighting.

The content structure should allow a future `/blog` route without restructuring the entire application.

Do not install MDX dependencies during v1.

---

## 5. Contact and Email — v1.1

Not required for the initial release.

Possible implementation:

- React Hook Form.
- Zod.
- Next.js Route Handler.
- Resend.
- Honeypot spam protection.
- Rate limiting.
- Optional Cloudflare Turnstile.

Private API keys must remain server-side.

Do not expose secrets through `NEXT_PUBLIC_` variables.

For v1, use `mailto:` and social links.

---

## 6. UI Utilities

`shadcn init` generates `src/lib/utils.ts` with the shared `cn()` helper. With the current shadcn CLI (4.24.x) that helper is re-exported from the `cn` package; the CLI also installs the other dependencies the generated primitives need (`lucide-react`, `radix-ui`, `class-variance-authority`, `tw-animate-css`). Reuse that helper; do not install or create duplicates.

Do not create unnecessary abstraction layers.

---

## 7. Quality Tooling

Required:

- ESLint (flat config generated by `create-next-app`; run via `eslint .` because `next lint` is removed in Next.js 16).
- Prettier.
- `prettier-plugin-tailwindcss`.
- TypeScript type checking.

Prettier v3 with Tailwind CSS v4: configure the plugin in `.prettierrc` with `"tailwindStylesheet": "./src/app/globals.css"`. Do not create a Tailwind v3 style `tailwind.config.*` just for the Prettier plugin.

Scripts:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  }
}
```

Verify compatibility with the installed Next.js and ESLint versions before configuring scripts.

Optional:

- Playwright.
- axe accessibility testing.
- Lighthouse CI.
- Husky.
- lint-staged.

---

## 8. SEO

Use:

- Next.js Metadata API.
- `sitemap.ts`.
- `robots.ts`.
- Canonical URLs.
- OpenGraph metadata.
- Twitter card metadata.
- `next/og` for generated social images.
- JSON-LD Person schema.

The site URL must come from a centralized configuration.

---

## 9. Analytics

Use:

- Vercel Analytics.
- Vercel Speed Insights.

Only load analytics after deployment is ready (Phase 11). Gate the components behind `NEXT_PUBLIC_ENABLE_ANALYTICS=true` so development, preview, and local production builds do not load analytics scripts. See `TASKS.md` Phase 11.

Avoid unnecessary analytics libraries.

---

## 10. Images and Assets

Use:

- `next/image`.
- WebP or AVIF where appropriate.
- Responsive image sizing.
- Lazy loading for non-critical images.
- Priority loading only for critical above-the-fold imagery.

Organize assets:

```text
public/
├── images/
│   ├── profile/
│   ├── projects/
│   └── shared/
├── certificates/
├── cv/
└── icons/
```

Do not use placeholder images as final production content.

---

## 11. Environment Variables

Create `.env.example`.

```env
# Public site URL used for metadata, canonical URLs, sitemap, and robots.
# Fallback in development: http://localhost:3000
NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# Enable Vercel Analytics and Speed Insights only after deployment (Phase 11).
NEXT_PUBLIC_ENABLE_ANALYTICS=false

# v1.1 contact integration (not used in v1)
RESEND_API_KEY=
CONTACT_TO_EMAIL=
```

Never commit `.env.local`. The default Next.js `.gitignore` ignores `.env*`, so add `!.env.example` to `.gitignore` to keep the example tracked.

The site must still work without optional v1.1 variables and without analytics variables.

### Site URL Configuration

Create `src/lib/site.ts` as the single source of truth for the site URL. It exposes a helper that reads `NEXT_PUBLIC_SITE_URL`, validates it as an absolute URL, trims trailing slashes, and falls back to `http://localhost:3000` when the variable is absent during local development.

---

## 12. Project Structure

Recommended:

```text
portfolio/                      # repository root
├── AGENTS.md
├── PRD.md
├── UIUX.md
├── TECH_STACK.md
├── CONTENT.md
├── TASKS.md
├── README.md
├── .env.example
├── .nvmrc
├── .prettierrc
├── .prettierignore
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── shared/
│   ├── certificates/
│   └── cv/
├── content/                    # imported via @content/* alias
│   ├── profile.ts
│   ├── projects.ts
│   ├── experience.ts
│   ├── education.ts
│   ├── skills.ts
│   ├── certificates.ts
│   └── socials.ts
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── certificates/
│   │   │   └── page.tsx
│   │   ├── cv/
│   │   │   └── route.ts
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── projects/
│   │   ├── certificates/
│   │   └── ui/
│   ├── lib/
│   │   ├── site.ts
│   │   └── utils.ts
│   └── types/
└── package.json
```

Because `create-next-app --src-dir` maps `@/*` to `./src/*`, `tsconfig.json` must also map the content alias:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
      "@content/*": ["./content/*"]
    }
  }
}
```

Adjust only when there is a clear technical reason. Do not create redundant folders, and remember that empty folders are not tracked by Git; create directories when files are added.

---

## 13. Scaffolding

`create-next-app` refuses to run directly in a folder that contains arbitrary files, including these Markdown docs. Scaffold into a temporary sibling directory, then merge the generated files into the repository root.

```powershell
# 0. Prerequisites: Node 24 LTS and pnpm
npm install -g pnpm@latest

# 1. Scaffold outside the repository
pnpm create next-app@latest ../portfolio-scaffold --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --empty --disable-git --skip-install --yes

# 2. Copy generated files into this repository root:
#    package.json, tsconfig.json, next.config.ts, postcss.config.mjs,
#    eslint.config.mjs, next-env.d.ts, .gitignore, public/, src/
#    Do NOT copy the scaffold's AGENTS.md or README.md over this project's docs.
#    Delete ../portfolio-scaffold afterwards.

# 3. Install dependencies once in the repository root
pnpm install

# 4. Initialize shadcn/ui (interactive)
#    Template: Next.js, base: Radix, preset: neutral, CSS variables: yes
pnpm dlx shadcn@latest init

# 5. Add only the primitives that are actually used (add as needed)
pnpm dlx shadcn@latest add dialog sheet

# 6. Add remaining approved dependencies
#    Check package.json first: shadcn init already installs lucide-react,
#    radix-ui, class-variance-authority, cn, tw-animate-css, and the shadcn CLI.
pnpm add next-intl
pnpm add -D prettier prettier-plugin-tailwindcss
```

Notes:

- `--empty` generates a minimal starter without the default marketing page.
- `--disable-git` avoids creating a nested repository.
- `--skip-install` avoids installing dependencies twice; run `pnpm install` in the repository root after merging.
- pnpm 10+ blocks dependency build scripts by default. If pnpm reports ignored build scripts, review and approve them with `pnpm approve-builds` or `pnpm.onlyBuiltDependencies` as needed.
- Add `"packageManager": "pnpm@12.30.1"` (or the installed pnpm version) to `package.json`, plus `.nvmrc` containing `24`.

Before installation:

1. Verify current Node.js LTS compatibility (verified on Node 24.19.0).
2. Verify package versions (verified latest compatible versions: Next.js 16.5.3, React 19.3.1, Tailwind CSS 4.3.5, next-intl 4.17.4, shadcn CLI 4.24.1, pnpm 12.30.1 as of 2026-12-19).
3. Verify the current shadcn initialization workflow.
4. Confirm Tailwind CSS v4 is installed.
5. Avoid mixing old and new configuration patterns.

---

## 14. Alternatives Considered

### Astro

Not selected because the project benefits from the React and Next.js ecosystem and future interactive features.

### Vite + React SPA

Not selected because the portfolio requires strong SEO and server-rendered/static content capabilities.

### CMS

Not selected because a personal portfolio with relatively infrequent updates does not need an admin system in v1.

### Backend Database

Not selected because all v1 content is static and version-controlled.

---

## 15. Technical Decision Rules

Do not change the approved stack simply because another technology is available.

If a technical change is necessary:

- Explain the problem.
- Explain the proposed alternative.
- Describe the benefits and trade-offs.
- Wait for owner approval.

Prefer simple, reliable solutions over unnecessary architectural complexity.
