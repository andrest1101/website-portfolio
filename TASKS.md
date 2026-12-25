# TASKS.md — Portfolio Development Roadmap

**Project:** Andre's Personal Portfolio  
**Version:** 1.0  
**Development Method:** Incremental, phase-based implementation  
**Approval:** Owner approval required between phases

---

## Development Rules

The coding agent must complete one phase at a time.

At the end of each phase:

1. Run `pnpm lint`.
2. Run `pnpm typecheck`.
3. Run `pnpm build`.
4. Fix blocking errors.
5. Inspect the rendered UI when applicable.
6. Report completed work and limitations.
7. Wait for owner approval.

Do not proceed automatically.

A successful build alone does not mean a phase is complete.

---

### Interaction polish (2026-12-25)

- Interests now include Art and Music (EN) and Seni and Musik (ID) in `content/{en,id}/profile.ts`; `CONTENT.md` and `UIUX.md` reflect the updated list.
- Added a shared `ZoomableImage` stage. It is used by the Project, Art, and Design image lightboxes, the Figma album stage, and the case-study hero cover via a new magnifier control. Zoom supports buttons, double-click, touchpad pinch or Ctrl + scroll, pan once zoomed, and keyboard `+`/`-`/`0`. Magnifier affordances on Art, Design, and Project gallery cards are visible at rest instead of hover-only.
- Navigation motion: same-page hash links now use a cancelable smooth scroll capped at about 0.65 seconds and play a short settle on the target section. Cross-page hash navigation jumps to the target before the new route paints. Route view transitions now slide (exit in 0.16 seconds, fade in 0.18 seconds, horizontal slide about 0.36 seconds), with `nav-back` links sliding in from the left.

## Launch Readiness Snapshot (2026-12-19)

### Completed

- Phases 0–10 implemented and verified for all routes and features that do not depend on unconfirmed owner content.
- Phase 11 technical audit completed: placeholder/TODO scan, internal route and link checks, browser console checks, environment configuration checks, and final production build.
- Environment gates verified: default builds load zero analytics scripts; `NEXT_PUBLIC_ENABLE_ANALYTICS=true` loads both Vercel Analytics and Speed Insights. `NEXT_PUBLIC_SITE_URL` propagates to canonical URLs, Open Graph/Twitter metadata, JSON-LD, sitemap, and robots.
- Accessibility: axe reports `violations: []` across audited light/dark routes; keyboard, reduced-motion, and dialog focus checks passed; Lighthouse Accessibility, Best Practices, and SEO scored 100 locally.
- Performance: local production Lighthouse mobile runs scored Performance 95 (3/3), Accessibility 100, Best Practices 100, SEO 100 (LCP 2.78–2.85 s modeled, FCP 0.91 s, TBT 73–108 ms, CLS 0). Desktop `/projects` scored 100 in all categories. Re-run Lighthouse on the deployed production URL before drawing production conclusions.

### Blocked — awaiting owner input, assets, or deployment authorization

These items stay unchecked below and are never fabricated in the UI:

- Remaining owner content: achievements, CekGizi personal contributions (`[NEEDS INPUT]`), Sign Language Learning Website role/period/technology/features/contributions/results/links (`[NEEDS INPUT]`), education period/GPA/coursework, and X/domain links (not provided).
- Remaining assets: CV PDF (`public/cv/andre-cv.pdf`) — CV CTAs stay hidden and `/cv` returns an honest 404; Sign Language Learning Website screenshot — typographic cover fallback remains.
- Deployment tasks were **not** performed: no push, Vercel setup, production environment variables, analytics activation, custom domain, HTTPS verification, production route checks, or production Lighthouse run. `git push` has not been run.

### Content & motion update (2026-12-19)

- Console-hygiene pass (2026-12-20): pointer-driven values (`--hero-*`, `--tilt-*`, `--mag-*`, `--lens-*`, `--marquee-x`, `--scroll-progress`) are written through a dedicated stylesheet rule (`src/lib/motion-style.ts`) instead of React-rendered elements, and tilt/magnetic effects are scoped with `:hover`, eliminating hydration mismatches on locale switches without the whole-document style invalidation of root-level variables. Sigap Netra now leads the project collection in both locales (CekGizi is second).

- Filled `CONTENT.md` content integrated into `content/{profile,socials,projects,experience,skills,certificates}.ts`: production email, GitHub/LinkedIn/Instagram, five projects (CekGizi, Sigap Netra, LiterasiAI, Dompetku, Sign Language Learning Website), PKM-KC collaborative experience and other activities, full verified skill groups, and five Dicoding certificates with credential links.
- Owner assets organized and wired: portrait cutouts at `public/images/profile/andre-portrait.webp` and `andre-dragon.webp`; optimized 2000×1125 project covers for Sigap Netra, LiterasiAI, and Dompetku derived from the 6000×3375 originals (originals kept in gitignored `source-assets/projects/`); certificate PNGs renamed by credential slug under `public/images/certificates/`.
- Expressive motion direction implemented with owner approval and documented in `UIUX.md` §6.2, §9, and §11: hero entrance choreography, aura orbs, pointer spotlight, rotating badge, toolkit marquee, stronger staged reveals, scroll-driven parallax/rules, pointer tilt + spotlight, magnetic CTAs, image sheen/zoom, reading-progress bar, page-enter template, and View Transitions circular theme wipe — all transform/opacity/clip-path based and fully disabled under `prefers-reduced-motion`.
- Third motion pass (owner request, 2026-12-19): replaced DOM-mutating reveal/flip effects with Web Animations API animations to eliminate hydration mismatches, removed the `motion` dependency, added React view transitions with a shared project-cover morph, kept the case-study page animated (hero entrance, flip section headings, staggered reveals), anchored the project covers at a safe 16:9 crop with only a 1.02 hover zoom, added hero pointer depth, card hover overlays, filter stagger, and a certificate lightbox zoom, and opted `/projects/[slug]` out of instant-navigation validation with `instant = false`.
- Motion and navigation polish (owner request, 2026-12-19): motion preference is now on by default (unless the OS requests reduced motion) with a true on/off switch that persists across language switches; same-page anchor links smooth-scroll and cross-page hashes scroll after navigation; the theme wipe runs at 1.1s with a softened old-layer settle; and the hero caption now carries only the full name while the duplicate location chip and About availability pill were removed.
- Portrait audio badge (owner request, 2026-12-19): replaced the rotating availability text with a vinyl play/pause button at the portrait corner; the availability statement stays only in the hero eyebrow row. Audio is owner-provided (`public/audio/all-i-ask.mp3`, plus `all-too-well.mp3` since 2026-12-20), never autoplays, uses modest volume, and spins the disc only while playing; the spin stops under reduced motion while audio stays playable. With two tracks, the skip button sits beside the vinyl and cycles them, keeping playback when the current track was playing. All Too Well carries a `gain` of 2.5 because its master is ~8 dB quieter than All I Ask.
- Portrait lens pass (owner request, 2026-12-19): replaced the single portrait with the two HD cutouts (`andre-portrait.webp` and `andre-dragon.webp`, 1400×1869 WebP derivatives; originals in gitignored `source-assets/profile/`). The hero uses a feathered radial-mask lens driven by `--x`, `--y`, and `--r` with rAF lerp and a clip-path fallback, plus a keyboard/touch toggle that swaps the full dragon portrait. The About card uses the base cutout on the themed portrait stage. Project covers no longer receive parallax scaling.
- Portrait alignment (owner request, 2026-12-19): the two AI cutouts place the subject differently inside identical canvases, so the overlay uses a static face-anchored correction (`--dragon-x`, `--dragon-y`, `--dragon-scale`). `?debugPortrait=1` shows both layers at 45% with a labeled grid and readout; `?debugPortrait=base` and `?debugPortrait=dragon` isolate each layer for verification.
- About portrait (owner request, 2026-12-19): the About card now uses the alternate side-profile beach portrait at its original 1920×1532 resolution in the previous 16:10 frame, so the face is fully visible without downscaling the source.
- Second motion pass (owner request, 2026-12-19): portrait metadata updated to 842×1070; letter-flip section headings and a hero typewriter; draggable toolkit marquee with auto-scroll, momentum, keyboard support and a reduced-motion fallback; sliding theme pill plus a longer circular View Transition with a non-View-Transitions overlay fallback; parallax project covers, timeline draw, stronger hover/underline/sheen states; and an explicit Motion toggle that can override reduced motion while the default still follows the OS.
- Remaining gaps stay omitted rather than invented: no CekGizi contributions/cover, no Sign Language details/cover, no CV PDF, no achievements, no X/domain link.

### Design collection update (2026-12-23)

- Added the separate Design collection with `/design` (EN) and `/id/design` (ID), kept apart from the five software project case studies. The nav item and footer link sit after Certificates and before Art; the homepage section `#design` previews four featured works and routes to the full gallery through "View all {count} design works".
- Categories are SOLIDWORKS, AutoCAD, Figma, and Poster (Project Based Learning); only categories with published works render as filters. Nineteen owner-supplied PNG screenshots (13 SOLIDWORKS, 6 AutoCAD) are published under `public/images/design/` without titles, dates, or invented metadata; gallery images are served unoptimized to preserve their sharpness and uncropped in the lightbox. Figma and Poster works were added in the 2026-12-25 expansion below; downloadable CAD/SOLIDWORKS source files are still not added.

### Design collection expansion: posters and Figma albums (2026-12-25)

- Added the two owner-supplied posters (`stop-distraksi-handphone.webp` and `cartesian-mesin-kendali.webp`, 2000×2828 WebP quality 90 derived from the 4961×7016 originals kept in gitignored `source-assets/design/poster/`) under the Poster (Project Based Learning) category.
- Added four Figma project albums (Habify, LaporAja, Puskeshat, Rupchain) with 12 static screens each. Project folders and screens were renamed to semantic, ordered file names; each project has an accurate README.md. LaporAja's duplicate home export was removed from the public set and kept in `source-assets/design/figma/laporaja-app/`.
- Figma is shown as album cards that open a dedicated dialog with a full-size screen stage (unoptimized), thumbnail filmstrip, Arrow/Home/End navigation, metadata sidebar, and an explicit "static UI design only, no interactive prototype" notice. The image lightbox now cycles only through image works so card numbers match the viewer counter.
- The Design collection now totals 25 works (13 SOLIDWORKS, 6 AutoCAD, 4 Figma albums, 2 posters) in both EN and ID. The homepage teaser shows one pick per category. Downloadable CAD/SOLIDWORKS source files remain deferred.

### Bilingual update (2026-12-19)

- next-intl locale routing: English at `/`, Indonesian at `/id`, all pages under `src/app/[locale]`, and `src/proxy.ts` combining locale negotiation with the unknown-project 404 guard.
- UI messages live in `messages/{en,id}.json`; owner content lives in parallel `content/{en,id}` bundles behind `getContent(locale)`.
- Language switcher in the header, mobile menu, and footer preserves the current path and hash. Internal links use `LocalizedLink` so Indonesian pages never point back to English routes.
- Metadata is localized per page: canonical per locale, `hreflang` en/id/x-default, two-language sitemap, localized JSON-LD and certificate dates.
- Indonesian translations were drafted by the agent and **await owner review** for technical terminology and nuance.
- The pre-paint preferences script now lives in `public/preferences-init.js`; its client copy is rendered as an inert data block so React no longer warns about a script tag during locale switches. Theme and motion attributes are re-applied after the `[locale]` root layout remounts.
- Verified in both locales: all routes, axe (0 violations), keyboard, no-JS visibility, overflow 360–1440, hydration stress test, and Lighthouse (desktop 100, mobile 94–96).

### Verification commands run

- `pnpm lint`, `pnpm typecheck`, `pnpm format:check`, `pnpm build`
- Local production browser checks: all 8 public routes, unknown project slug 404, `/cv` 404 without a PDF (and attachment response with a temporary fixture), internal hrefs, console errors/exceptions, horizontal overflow at 360/390/768/1024/1440, keyboard focus, reduced motion, axe, metadata, sitemap, robots, OG images, and Person JSON-LD.

---

# Phase 0 — Repository and Environment Setup

### Goal

Create a clean and reliable Next.js development environment.

### Tasks

- [x] Inspect existing repository.
- [x] Confirm current Node.js LTS compatibility (Node 24 LTS).
- [x] Install pnpm and pin `packageManager` / `.nvmrc`.
- [x] Scaffold Next.js App Router via temporary folder, then merge into repository root.
- [x] Configure TypeScript strict mode.
- [x] Configure Tailwind CSS v4.
- [x] Configure ESLint (flat config, `eslint .`).
- [x] Install approved dependencies.
- [x] Initialize shadcn/ui (base Radix, neutral preset, CSS variables).
- [x] Vérify `cn()` utility and shadcn base files generated by init.
- [x] Configure Prettier.
- [x] Configure Tailwind Prettier plugin with Tailwind v4 `tailwindStylesheet`.
- [x] Create project folder structure and `@content/*` alias.
- [x] Create `.env.example` and allow it in `.gitignore` (`!.env.example`).
- [x] Verify `.gitignore`.
- [x] Create README with installation and development instructions.
- [x] Keep planning documents at repository root (no `/docs` move for v1).
- [x] Verify the development server works.

### Acceptance Criteria

- Next.js runs successfully.
- TypeScript strict mode is enabled.
- Tailwind v4 works.
- Dependencies are compatible.
- No unnecessary dependencies are installed.
- Repository structure is clean.
- README explains how to run the project.

### Verification

- [x] `pnpm lint`
- [x] `pnpm typecheck`
- [x] `pnpm build`

**STOP: Request owner approval.**

---

# Phase 1 — Design System Foundation

### Goal

Establish a consistent visual system before building the actual website.

### Tasks

- [x] Implement light theme tokens.
- [x] Implement dark theme tokens.
- [x] Implement typography.
- [x] Configure next/font.
- [x] Configure ThemeProvider.
- [x] Build ThemeToggle.
- [x] Verify/reuse `cn()` utility generated by shadcn in `src/lib/utils.ts`.
- [x] Build Button.
- [x] Build Badge.
- [x] Build Card.
- [x] Build Container.
- [x] Build SectionHeading.
- [x] Configure MotionConfig.
- [x] Build Reveal wrapper if necessary.
- [x] Build reusable spacing and layout patterns.
- [x] Implement focus states.
- [x] Implement skip-to-content link.
- [x] Configure base metadata.

### Acceptance Criteria

- Design tokens are centralized.
- Light and dark themes work.
- Theme preference persists.
- No obvious theme flash.
- Shared components are reusable.
- Contrast is checked.
- Reduced motion is supported.

### Verification

- [x] `pnpm lint`
- [x] `pnpm typecheck`
- [x] `pnpm build`
- [x] Inspect both themes.
- [x] Inspect component states.

**STOP: Request owner approval.**

---

# Phase 2 — Content Architecture

### Goal

Create a reusable and strongly typed content layer.

### Tasks

- [x] Define Profile type.
- [x] Define Project type.
- [x] Define Experience type.
- [x] Define Education type.
- [x] Define SkillGroup type.
- [x] Define Certificate type.
- [x] Define SocialLink type.
- [x] Create `/content/profile.ts`.
- [x] Create `/content/projects.ts`.
- [x] Create `/content/experience.ts`.
- [x] Create `/content/education.ts`.
- [x] Create `/content/skills.ts`.
- [x] Create `/content/certificates.ts`.
- [x] Create `/content/socials.ts`.
- [x] Implement project helper functions.
- [x] Implement featured project selection.
- [x] Implement project lookup by slug.
- [x] Implement category filtering.
- [x] Validate missing content.
- [x] Ensure no invented information is introduced.

### Acceptance Criteria

- Content is separated from UI.
- TypeScript catches invalid data.
- Projects can be reused across multiple routes.
- Missing information is handled safely.
- Empty social links are not rendered.

### Verification

- [x] `pnpm lint`
- [x] `pnpm typecheck`
- [x] `pnpm build`

**STOP: Request owner approval.**

---

# Phase 3 — Global Layout

### Goal

Build the overall site structure.

### Tasks

- [x] Root layout.
- [x] Navbar.
- [x] Desktop navigation.
- [x] Mobile navigation.
- [x] Theme toggle integration.
- [x] Build active-section mechanism (IntersectionObserver hook / client isolation).
- [x] Anchor targets planned and applied as sections are built in Phase 4.
- [x] Footer.
- [x] Section anchor behavior.
- [x] Scroll behavior.
- [x] Skip link.
- [x] Global layout consistency.

### Acceptance Criteria

- Navigation works.
- Mobile menu works.
- Theme toggle works.
- Active-section mechanism is wired and keyboard navigation works.
- Anchor hrefs resolve to sections delivered in Phase 4.
- Full scroll-spy verification happens in Phase 4 once all homepage sections exist.
- Layout remains consistent across routes.
- Keyboard navigation works.

### Verification

- [x] `pnpm lint`
- [x] `pnpm typecheck`
- [x] `pnpm build`
- [x] Desktop screenshot review.
- [x] Mobile screenshot review.

**STOP: Request owner approval.**

---

# Phase 4 — Homepage

### Goal

Build all primary homepage sections.

> **Status note (2026-12-19):** No profile photograph or real project screenshots have been supplied. The hero renders an honest typographic identity plate and project cards render honest typographic fallback covers. Conditional fields (email, social links, CV CTA, certificate gallery, timeline period/contributions) are implemented and remain hidden until verified owner data exists.

### Tasks

#### Hero

- [x] Hero layout.
- [x] Name and role.
- [x] Tagline.
- [x] Primary CTA.
- [x] Secondary CTA.
- [x] Social links.
- [ ] Profile image integration.
- [x] Subtle visual details.

#### About

- [x] Biography.
- [x] Education.
- [x] Current focus.
- [x] Personal interests.
- [x] Supporting visual.

#### Featured Projects

- [x] Featured project section.
- [x] Project cards.
- [ ] Project-specific images.
- [x] Technology badges.
- [x] Project links.
- [x] See-all-projects link.

#### Experience

- [x] Timeline layout.
- [x] Experience entries.
- [x] Achievement descriptions.
- [x] Period labels.

#### Skills

- [x] Skill groups.
- [x] Technology chips.
- [x] Responsive layout.

#### Certificates

- [x] Certificate cards.
- [x] Issuer and date.
- [x] Credential links.
- [x] Use the shared accessible gallery dialog (also used by `/certificates` in Phase 7; build the shared component once).
- [x] Hide the section and its navigation item when no verified certificates exist.

#### Contact

- [x] Contact headline.
- [x] Email link.
- [x] Copy email interaction.
- [x] Social links.
- [x] CV download CTA.

### Acceptance Criteria

- Every homepage section works.
- Content is accurate.
- Layout hierarchy is clear.
- Images are optimized.
- All links work.
- No fake statistics appear.
- Mobile layout is intentional.
- Scroll-spy active-section indication verified with all homepage sections.
- Reduced-motion behavior verified.
- Project images use real screenshots when supplied; otherwise an honest typographic fallback cover is rendered (never a fake screenshot).

### Verification

- [x] `pnpm lint`
- [x] `pnpm typecheck`
- [x] `pnpm build`
- [x] Full-page desktop screenshot review.
- [x] Full-page mobile screenshot review.
- [x] Keyboard interaction test.
- [x] Console error check.

**STOP: Request owner approval.**

---

# Phase 5 — Project Collection

### Goal

Build the complete project listing page.

### Tasks

- [x] `/projects` page.
- [x] Project grid.
- [x] Project category labels (projects may have multiple categories).
- [x] Category filters.
- [x] Empty filter state.
- [x] Responsive layout.
- [x] Project detail links.
- [x] Featured project distinction.

### Acceptance Criteria

- All published projects appear.
- Filters work correctly.
- Cards use consistent image presentation.
- Project links resolve.
- No broken images.
- Mobile filters remain usable.

### Verification

- [x] `pnpm lint`
- [x] `pnpm typecheck`
- [x] `pnpm build`
- [x] Test every filter.
- [x] Inspect mobile and desktop layouts.

**STOP: Request owner approval.**

---

# Phase 6 — Project Case Studies

### Goal

Create detailed individual project pages.

### Tasks

- [x] Create project detail template.
- [x] Implement `generateStaticParams`.
- [x] Implement `generateMetadata`.
- [x] Project overview.
- [x] Problem section.
- [x] Solution section.
- [x] Features.
- [x] Personal contributions.
- [x] Technical implementation.
- [x] Technology stack.
- [x] Challenges and decisions.
- [x] Results and current status.
- [x] Screenshot gallery.
- [x] Repository and demo links.
- [x] Related project navigation.
- [x] Not-found handling.

### Acceptance Criteria

- Each project has a valid slug.
- Pages are generated correctly.
- Metadata is project-specific.
- Content is factually accurate.
- Personal contributions are clear.
- Missing information is not fabricated.
- Screenshots are readable.

### Priority

Complete CekGizi as the first detailed case study.

Other projects may use the same template with only verified content.

### Verification

- [x] `pnpm lint`
- [x] `pnpm typecheck`
- [x] `pnpm build`
- [x] Test all project routes.
- [x] Inspect project case studies.

**STOP: Request owner approval.**

---

# Phase 7 — Certificates and CV

### Goal

Provide professional evidence of learning and achievements.

> **Status note (2026-12-19):** No verified certificates are published, so `/certificates` renders its honest empty state and the homepage certificates section/navigation item stay hidden. `/cv` returns an honest 404 until `public/cv/andre-cv.pdf` exists; the attachment route was verified with a temporary PDF fixture.

### Tasks

- [x] `/certificates` page.
- [x] Certificate gallery (reuse shared gallery/dialog components from Phase 4).
- [x] Certificate category labels.
- [x] Credential verification links.
- [x] Accessible image dialog.
- [x] Honest empty state when no verified certificates exist.
- [x] CV PDF integration.
- [x] `/cv` route handler (returns PDF attachment; 404 when PDF is not configured).
- [x] Download behavior.
- [x] Missing file handling (CV CTAs hidden when PDF unavailable).

### Acceptance Criteria

- Certificates are real and verified.
- Credential links work.
- Images are readable.
- CV download works.
- No fake certificates appear.

### Verification

- [x] `pnpm lint`
- [x] `pnpm typecheck`
- [x] `pnpm build`
- [x] Test credential links.
- [x] Test CV download.

**STOP: Request owner approval.**

---

# Phase 8 — Visual Refinement

### Goal

Bring the implementation to the quality level defined in UIUX.md.

### Tasks

- [x] Refine hero composition.
- [x] Refine section spacing.
- [x] Refine typography.
- [x] Refine image presentation.
- [x] Refine project cards.
- [x] Refine interaction states.
- [x] Refine animations.
- [x] Remove unnecessary decoration.
- [x] Check dark theme.
- [x] Check light theme.
- [x] Check all responsive breakpoints.
- [x] Check reduced-motion behavior.
- [x] Fix visual inconsistencies.

### Responsive QA

- [x] 360px.
- [x] 390px.
- [x] 768px.
- [x] 1024px.
- [x] 1440px.

### Acceptance Criteria

- No horizontal overflow.
- No clipped content.
- No broken layouts.
- Typography is consistent.
- Visual hierarchy is clear.
- Mobile composition feels intentional.
- Animations remain subtle.
- Design matches UIUX.md.

### Verification

- [x] `pnpm lint`
- [x] `pnpm typecheck`
- [x] `pnpm build`
- [x] Screenshot comparison.
- [x] Manual interaction review.

**STOP: Request owner approval.**

---

# Phase 9 — Accessibility and Performance

### Goal

Improve technical quality before launch.

### Tasks

- [x] Audit semantic HTML.
- [x] Audit heading hierarchy.
- [x] Audit keyboard navigation.
- [x] Audit focus states.
- [x] Audit image alt text.
- [x] Audit color contrast.
- [x] Audit dialogs.
- [x] Audit mobile menu.
- [x] Audit reduced motion.
- [x] Optimize images.
- [x] Optimize font loading.
- [x] Remove unnecessary JavaScript.
- [x] Inspect bundle size.
- [x] Run Lighthouse.
- [x] Run axe accessibility checks.
- [x] Fix major accessibility violations.
- [x] Fix performance bottlenecks.

### Acceptance Criteria

- No critical accessibility issue.
- No major keyboard interaction failure.
- No significant layout shift.
- Images are optimized.
- No unnecessary dependencies.
- Lighthouse targets are met or remaining limitations documented.

### Targets

- Lighthouse Performance: 95+.
- Lighthouse Accessibility: 95+.
- Lighthouse Best Practices: 95+.
- Lighthouse SEO: 95+.

These are quality targets, not guarantees. Test production deployment under consistent conditions.

> **Verified results (2026-12-19, local production build):** Mobile Lighthouse on `/` scored Performance 95 (3/3 runs), Accessibility 100, Best Practices 100, SEO 100; CLI diagnostics report LCP 2.78–2.85 s modeled, FCP 0.91 s, TBT 73–108 ms, CLS 0. Desktop Lighthouse on `/projects` scored 100 in all four categories. Re-run Lighthouse on the deployed production URL after launch.

**STOP: Request owner approval.**

---

# Phase 10 — SEO and Analytics

### Goal

Prepare the website for discovery and sharing.

### Tasks

- [x] Page-specific metadata.
- [x] OpenGraph metadata.
- [x] Twitter card metadata.
- [x] Canonical URLs.
- [x] Sitemap.
- [x] Robots configuration.
- [x] JSON-LD Person.
- [x] Dynamic OG image.
- [x] Verify metadata on every route.
- [x] Defer analytics to Phase 11 (see TECH_STACK §9).

### Acceptance Criteria

- Correct page titles.
- Correct descriptions.
- Correct social previews.
- Valid sitemap.
- Correct canonical URLs.
- Valid structured data.
- No broken SEO routes.

**STOP: Request owner approval.**

---

# Phase 11 — Final Content and Launch Preparation

### Goal

Prepare the website for public release.

> **Status note (2026-12-19):** Implementation, technical audit, content integration, and local production verification are complete. Unchecked items require owner-supplied content/assets or deployment authorization and are intentionally not mocked. Analytics gating is implemented and tested, but activation stays deferred until the first successful deployment.

### Tasks

#### Personal Content

- [x] Confirm full name.
- [x] Confirm professional title.
- [x] Confirm tagline.
- [x] Confirm biography.
- [x] Confirm education.
- [x] Confirm project roles.
- [x] Confirm project dates.
- [x] Confirm certificates.
- [ ] Confirm achievements.
- [x] Confirm social links.
- [x] Confirm contact email.

#### Assets

- [x] Add real profile photograph.
- [ ] Add project screenshots. (Covers added for CekGizi, Sigap Netra, LiterasiAI, and Dompetku; Sign Language Learning Website still pending.)
- [x] Add certificate images.
- [ ] Add CV PDF.
- [x] Check image quality.
- [ ] Check image licenses and permissions.

#### Technical

- [x] Search for unresolved placeholders.
- [x] Search for TODO comments.
- [x] Test all internal routes.
- [x] Test all external links.
- [x] Check browser console.
- [x] Run final production build.
- [x] Verify environment configuration.

#### Deployment

- [ ] Push to GitHub.
- [ ] Connect repository to Vercel.
- [ ] Configure environment variables.
- [ ] Enable Vercel Analytics and Speed Insights behind `NEXT_PUBLIC_ENABLE_ANALYTICS` only after the first deployment works.
- [ ] Deploy production build.
- [ ] Configure custom domain.
- [ ] Verify HTTPS.
- [ ] Verify production routes.
- [ ] Run production Lighthouse tests.

> **Deployment status (2026-12-19):** Not performed. The repository is committed locally on `main`, but no push, Vercel project setup, environment configuration, analytics activation, custom domain, HTTPS verification, production route check, or production Lighthouse run has been executed.

### Final Acceptance Criteria

- No accidental placeholder content.
- No broken links.
- No broken images.
- No major console errors.
- No critical accessibility problems.
- Responsive layouts verified.
- Production deployment works.
- HTTPS works.
- Website content is factually accurate.

---

# Backlog — v1.1+

- [ ] Contact form.
- [ ] Resend email integration.
- [ ] Spam protection.
- [x] Indonesian translation.
- [x] next-intl integration.
- [ ] Blog using MDX.
- [ ] Technical articles.
- [ ] Testimonials.
- [ ] Playwright end-to-end tests.
- [ ] Additional project case studies.
- [ ] Improved analytics insights.

---

## Final Development Rule

Never skip a phase.

Never claim a feature is complete without verification.

Never proceed to the next phase without owner approval.

The goal is not merely to finish the website quickly.

The goal is to build a professional, maintainable, accurate, accessible, and visually excellent personal portfolio.
