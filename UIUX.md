# UIUX.md — Design System & Experience Specification

**Project:** Andre's Personal Portfolio  
**Design Direction:** Clean Editorial × Technical × Premium  
**Version:** 1.0

---

## 1. Design Philosophy

### Concept

"Clean engineer's notebook meets modern digital product studio."

The website should combine the clarity of an editorial publication with the precision of a modern software product.

It must feel:

- Clean.
- Confident.
- Technical.
- Personal.
- Warm.
- Modern.
- Thoughtfully designed.

The website should communicate engineering discipline and creative software development without looking overly corporate.

### Design Principles

1. Content before decoration.
2. Typography establishes hierarchy.
3. Whitespace creates visual breathing room.
4. Color is used intentionally.
5. Motion creates energy, hierarchy, and feedback — not noise.
6. Every section has its own visual purpose.
7. Mobile layouts are intentionally composed.
8. Project imagery must communicate real work.
9. Say each thing once per viewport: repeated location, availability, or identity labels compete for attention.

### Avoid

- Generic purple-blue gradients.
- Excessive glassmorphism.
- Repetitive card layouts.
- Overly rounded containers everywhere.
- Stock illustrations.
- Fake dashboard metrics.
- Decorative clutter that does not respond to the pointer or aid hierarchy.
- Unbounded parallax or continuous motion that ignores `prefers-reduced-motion`.
- 3D effects without an interaction purpose.
- Motion that hides content when JavaScript is unavailable.

---

## 2. Visual Identity

### Brand Positioning

Andre is a Mechatronics Engineering student focused on software development, AI, and digital products.

The visual identity should express:

- Analytical thinking.
- Technical curiosity.
- Practical creativity.
- Continuous development.

### Signature Visual Element

Use a restrained technical visual language:

- Fine grid details.
- Editorial section labels.
- Monospaced metadata.
- Subtle coordinate or engineering-inspired details.
- Structured layouts.
- Small accent elements.

These elements must remain secondary to content.

Do not turn the entire website into a technical dashboard.

---

## 3. Color System

Use CSS variables in `app/globals.css`.

### Light Theme

| Token         | Value     | Purpose                     |
| ------------- | --------- | --------------------------- |
| `--bg`        | `#FAFAF7` | Main background             |
| `--surface`   | `#FFFFFF` | Cards and elevated surfaces |
| `--surface-2` | `#F2F2EE` | Secondary surfaces          |
| `--border`    | `#E4E4DF` | Borders and dividers        |
| `--fg`        | `#111113` | Primary text                |
| `--fg-muted`  | `#5E5E66` | Secondary text              |
| `--accent`    | `#15803D` | Primary accent              |
| `--accent-fg` | `#FFFFFF` | Text on accent              |
| `--focus`     | `#15803D` | Focus indicator             |

### Dark Theme

| Token         | Value     | Purpose                     |
| ------------- | --------- | --------------------------- |
| `--bg`        | `#0B0B0C` | Main background             |
| `--surface`   | `#141416` | Cards and elevated surfaces |
| `--surface-2` | `#1C1C1F` | Secondary surfaces          |
| `--border`    | `#2A2A2E` | Borders and dividers        |
| `--fg`        | `#F4F4F2` | Primary text                |
| `--fg-muted`  | `#A1A1AA` | Secondary text              |
| `--accent`    | `#4ADE80` | Primary accent              |
| `--accent-fg` | `#052E16` | Text on accent              |
| `--focus`     | `#4ADE80` | Focus indicator             |

### Color Rules

- Body text must achieve at least 4.5:1 contrast.
- Large text must achieve at least 3:1 contrast.
- Interactive controls must remain distinguishable.
- Accent color should occupy no more than approximately 10% of a typical viewport.
- Do not use the accent color for every heading.
- Verify actual rendered contrast, especially for muted text and hover states.
- In the light theme, `--accent` (#15803D) on `--surface-2` (#F2F2EE) is about 4.47:1. Do not use accent-colored normal text on `--surface-2`; keep accent text on `--bg`/`--surface`, or use a darker accent (e.g. #166534, about 6.35:1) for that case.
- Card borders are decorative grouping only. Do not rely on border color alone to identify interactive controls or state; focus rings use `--focus` and meet non-text contrast.

---

## 4. Typography

### Primary Heading Font

Space Grotesk.

### Body Font

Geist Sans.

### Monospace Font

Geist Mono.

These three fonts are the locked choices for v1. Load them with `next/font/google` so they are self-hosted and optimized at build time.

### Typography Scale

| Element      | Desktop                       | Mobile                         |
| ------------ | ----------------------------- | ------------------------------ |
| Hero heading | `clamp(2.75rem, 7vw, 5.5rem)` | `clamp(2.5rem, 12vw, 3.75rem)` |
| H2           | `clamp(2rem, 4vw, 3rem)`      | `clamp(1.75rem, 8vw, 2.25rem)` |
| H3           | `1.25–1.5rem`                 | `1.125–1.375rem`               |
| Body         | `1–1.125rem`                  | `1rem`                         |
| Small text   | `0.75–0.875rem`               | `0.75–0.875rem`                |

Rules:

- Headings use weight 600–700.
- Heading tracking: approximately `-0.02em`.
- Body line height: 1.6–1.7.
- Reading width: approximately 65ch.
- Use monospace for metadata, dates, labels, and technical tags.

Avoid overly large paragraphs.

---

## 5. Layout System

### Main Container

- Maximum width: `max-w-6xl`.
- Horizontal padding: `px-5 md:px-8`.
- Consistent alignment across sections.

### Section Spacing

- Desktop: `py-24 md:py-28`.
- Mobile: `py-16 md:py-20`.

### Spacing Scale

Use consistent increments:

- 4px.
- 8px.
- 12px.
- 16px.
- 24px.
- 32px.
- 48px.
- 64px.
- 96px.

### Grid

Project grid:

- Mobile: 1 column.
- Tablet: 2 columns.
- Desktop: 2–3 columns depending on content.

Avoid forcing three columns when project imagery or text becomes cramped.

### Radius

- Large project cards: 16px.
- Buttons: 12px or pill-shaped, consistently applied.
- Chips: full rounded.
- Dialogs: 20px.

Use borders more often than shadows.

---

## 6. Homepage Experience

### 6.1 Navbar

Desktop:

- Name or minimal monogram on the left.
- Navigation links.
- Language switcher.
- Theme toggle.
- Contact CTA.

Mobile:

- Brand on the left.
- Menu button on the right.
- Accessible Sheet navigation.

Behavior:

- Sticky positioning.
- Subtle background after scrolling.
- Active section indication.
- No excessive height.
- No layout shift.

Navigation:

- Home.
- About.
- Projects.
- Experience.
- Certificates.
- Design.
- Art.

Link behavior:

- Navbar items are homepage section anchors (`/#about`, `/#projects`, `/#experience`, `/#certificates`, `/#design`, `/#art`); the Contact CTA targets `/#contact`. On the homepage they scroll smoothly to the section and indicate the active section.
- Design and Art sit after Certificates, in that order: Design for CAD, Figma UI, and poster work, Art for hand-drawn pieces. Each nav item lands on its homepage preview section; the full galleries (`/design`, `/art`) are reached through each preview's "View all" CTA, cards, and footer links. While `/design` or `/art` is open, its nav link keeps the active green underline.
- Dedicated pages (`/projects`, `/design`, `/art`, `/certificates`, `/cv`, project case studies) are reached through section CTAs, cards, and the footer.
- Navbar items without an available target section are hidden. For example, the Certificates item is hidden while no verified certificates exist.
- On subpages, the same anchor links navigate back to the homepage section.
- Clicking a section anchor on the same page scrolls smoothly instead of jumping; cross-page anchors navigate first and scroll after the page transition. Reduced motion switches this to an instant jump.

### 6.2 Hero

The hero is the most important visual section.

Composition:

- Two-column layout on desktop.
- Text and CTAs on the left.
- Professional portrait on the right.
- Stacked composition on mobile.

Content:

- Small introductory label.
- "Hi, I'm Andre."
- Professional positioning.
- Short, authentic value statement.
- View Projects CTA.
- Contact CTA.
- GitHub and LinkedIn links.

Portrait:

- Use the owner's actual photograph when provided.
- Prefer a professional portrait with natural lighting.
- Use a restrained crop.
- Avoid generic AI-generated human portraits as the final profile photo.

Visual treatment (expressive direction approved by owner):

- Clear typography as the primary focus, with the brand name underlined by an animated accent rule.
- One technical grid motif plus two soft, slow-drifting brand-tinted aura orbs and a pointer-reactive spotlight within the green/neutral palette.
- Staggered entrance choreography: eyebrow, headline, positioning, tagline, a typewriter focus line, CTAs, social links, and stats rise in sequence; the portrait frame reveals with a compact clip-path/scale settle.
- A vinyl play/pause badge at the bottom-left corner of the portrait, plus a floating focus chip at the top-right. Availability is stated once in the hero eyebrow row, not repeated on the portrait.
- No caption under the portrait: the name is already in the header brand and the hero copy, so the top-left and bottom-right brackets stay perfectly symmetric.
- No generic multi-color gradient blobs; the palette remains green/neutral.

### 6.3 About

Use an editorial two-column layout.

Left:

- Biography.
- Educational background.
- Technical and creative interests, including Art and Music.
- Current focus.

Right:

- Profile photograph or supporting visual.
- Location.
- Education.
- Current focus.
- Optional verified personal facts.

Do not repeat the entire hero introduction.

### 6.4 Featured Projects

Show three selected projects.

Visual requirements:

- Project-specific thumbnails.
- Consistent image ratios.
- Distinctive flagship project treatment.
- Technology chips.
- Short, readable descriptions.
- Clear case-study links.

The flagship project may receive a larger or asymmetric composition.

Avoid making every project card visually identical.

### 6.5 Experience

Use a vertical editorial timeline.

Each entry:

- Role.
- Organization.
- Period.
- Description.
- Verified contributions.
- Relevant technologies when applicable.

Use concise achievement statements.

### 6.6 Skills

Use grouped typography and chips.

Categories:

- Languages.
- Frontend.
- Backend.
- Mobile.
- Database and Cloud.
- Tools.
- Engineering Tools.
- Professional Skills.

No percentage bars.

### 6.7 Certificates

Use a responsive gallery.

Each card:

- Certificate thumbnail.
- Title.
- Issuer.
- Issue date.
- Credential link.

Lightbox:

- Accessible dialog.
- Focus management.
- Escape to close.
- Keyboard navigation.
- Image alternative text.

### 6.8 Design

A separate collection from software projects (the five project case studies stay unchanged). The homepage section previews four featured works, one from each category (a SOLIDWORKS assembly, an AutoCAD drawing, a Figma album, and a poster), and links to the full `/design` gallery through a "View all {count} design works" CTA.

- Categories: SOLIDWORKS, AutoCAD, Figma, Poster (Project Based Learning). Only categories that currently contain published works are shown as filters, so empty planned categories never appear.
- SOLIDWORKS and AutoCAD works and posters are published without invented titles, dates, or descriptions; each shows its category badge and gallery number until the owner supplies real details. Posters use the real titles printed on them for alt text.
- Figma is presented as four project albums (Habify, LaporAja, Puskeshat, Rupchain) rather than loose screens. Each album card shows a layered cover preview, year, tool, title, summary, and screen count; opening it reveals a dialog with the full-size screen stage, a thumbnail filmstrip, keyboard navigation (ArrowLeft/Right, Home, End), and a metadata sidebar (year, role, team, tools, description, responsibility, learning). The card footer carries the owner-supplied "View in Figma" link to the design file.
- Every Figma album states plainly that it is static UI design only, with no interactive prototype or functional app. The only outbound link is the owner-supplied Figma design file ("View in Figma" on the album card and in the dialog sidebar, opened in a new tab); no prototype links, fake controls, or claims of a working app are shown.
- Image works open in a lightbox that only cycles through the 23 image works (SOLIDWORKS, AutoCAD, posters); Figma albums never enter that image rotation. Image numbering is global across those works (SOLIDWORKS 01-13, AutoCAD 14-21, posters 22-23), so card badges, download labels, alt text, and the lightbox counter/navigation keep the same numbers under every category filter.
- Every SOLIDWORKS, AutoCAD, poster, and hand-drawn art work links to the owner-supplied Google Drive file through the same icon-only download button (44px circular button with the Download icon, a `Download`/`Unduh` tooltip, and a descriptive accessible label) on gallery cards and in both lightboxes. No visible "Download" text is shown. External links open in a new tab with `rel="noopener noreferrer"` and an accessible name that states the new tab; they are siblings of the viewer trigger, never nested inside it.
- Every image stage (Project, Art, Design image lightboxes, the Figma album stage, and the case-study hero cover) uses the shared zoomable image stage: zoom in/out/reset buttons, double-click, touchpad pinch or Ctrl + scroll, pan once zoomed, and keyboard `+`, `-`, `0`. The standard viewer is a wide landscape dialog (up to 1024px wide and 640px tall, with a 1rem viewport inset on small screens) rather than a narrow portrait card. A top-right maximize/restore control expands the containing lightbox or album dialog to the full viewport (100dvh) without changing the image zoom; it stays separate from the image zoom controls. The dialog and image stage use a short eased resize transition, disabled by Motion Off and reduced-motion preferences. Each viewer resets to its standard size the next time it opens. The image stage fills the remaining dialog height in both states, so the footer or navigation bar never clips on short viewports, and zoom/maximize/close controls keep 44px touch targets. Magnifier affordances are visible at rest, not only on hover.
- Gallery: category filter chips with counts (same pressed-state and live status pattern as Projects), masonry columns that keep each work's intrinsic aspect ratio, and dialogs loaded on demand the first time a work is opened.
- Homepage teaser cards use a 4:3 crop for images and the same layered preview stage for a Figma album; the gallery and lightbox never crop a work. Screenshots are served unoptimized so the owner's PNG exports keep their original sharpness.
- Source files are linked from the owner's README.md files under `public/images/design/<category>/` and `public/images/art/README.md`. Links are published exactly as supplied: the SOLIDWORKS file lists 14 Drive links for 13 images (entries 11 and 12 repeat one URL, and entry 14 has no matching image yet), and Art entries 04-14 share one URL.

### 6.9 Contact

Visual direction:

- Strong closing headline.
- Prominent email link.
- Copy email action.
- Social links.
- CV download.

Keep it simple and direct.

### 6.10 Footer

- Owner name.
- Copyright.
- Social links.
- Back-to-top.
- Minimal closing detail.

---

## 7. Project Detail Experience

Each case study should feel like a focused product story.

### Layout

1. Project title and summary.
2. Project hero image.
3. Metadata row: role, period, status.
4. Problem.
5. Solution.
6. Key features.
7. Technical implementation.
8. Personal contributions.
9. Challenges and decisions.
10. Results and status.
11. Image gallery.
12. Links.
13. Next project navigation.

Use a readable content width.

Large screenshots should be displayed clearly and must not be cropped in ways that hide important UI details.

---

## 8. Component Design

### Button

Variants:

- Primary.
- Secondary.
- Ghost.

Requirements:

- Minimum height 44px.
- Visible focus state.
- Consistent icon spacing.
- Clear hover and active states.

### Project Card

- Image ratio: 16:9 (matches owner-provided 16:9 project posters; avoids cropping logos or device edges).
- Title.
- Summary.
- Technology chips.
- Links.

Hover:

- Slight lift.
- Subtle border change.
- Minimal image scaling.

### Badge

- Monospaced or compact typography.
- Secondary background.
- Small consistent padding.

### Timeline

- Vertical line.
- Distinct marker.
- Date.
- Role.
- Organization.
- Description.

### Dialog

Use accessible primitives.

Requirements:

- Focus trap.
- Escape closes.
- Focus returns to trigger.
- Proper accessible title and description.

---

## 9. Motion System

Motion direction revised with owner approval (2026-12-19): the site moves beyond the original restrained defaults toward a bolder, more alive experience while remaining professional, accessible, and performant. Continuous effects are CSS; JavaScript-driven reveals and letter flips use the Web Animations API from a single small controller, and route changes use React view transitions.

### Principles

Motion must express hierarchy, respond to intent, and make the interface feel alive. It must never block reading, hide content, or run when the visitor prefers reduced motion.

### Defaults

- Entrance durations: 0.55–1.15 seconds.
- Ease: `cubic-bezier(0.16, 1, 0.3, 1)` for entrances; `cubic-bezier(0.22, 1, 0.36, 1)` for pointer feedback.
- Stagger: 60–120 ms between related elements.

### Choreography

- **Hero:** CSS-keyframed entrance for eyebrow, headline, positioning, tagline, CTAs, social links, and stats; a typewriter focus line that cycles verified `currentFocus` phrases after hydration; a clip-path/scale frame reveal for the portrait; slow-drifting aura orbs; rotating circular text badge; pulse dot on the availability pill; pointer-tracked spotlight (`--mx`/`--my`).
- **Page enter:** each page is wrapped in a React `<ViewTransition>` with a short enter/exit glide. Unmarked navigations slide in from the right; navigations tagged `nav-back` (for example returning to the home page from a subpage) slide in from the left. Old content leaves quickly, new content fades fast, and the horizontal slide lasts about 0.36 seconds. Project cover images share a `view-transition-name` so the poster morphs between its card and the case-study hero. The header and footer sit outside the transition and stay anchored. `src/app/template.tsx` keeps a transform-only fallback for browsers without View Transitions.
- **Section jumps:** navbar and in-page hash links scroll to the target with a cancelable smooth scroll capped at about 0.65 seconds, then play a short settle on the target section, mirroring the direction of travel. Cross-page hash navigation jumps to the target before the new route paints, so the route transition captures the page already at the section.
- **Toolkit marquee:** a draggable strip under the hero listing verified tools. It auto-scrolls slowly, supports pointer drag with momentum, arrow-key panning, pause on hover/focus, and a screen-reader list. Under reduced motion the automatic scroll stops but manual dragging still works.
- **Scroll reveals:** progressive-enhancement `Reveal` wrapper with `up`, `left`, `right`, `zoom`, and `fade` variants. Hidden only after hydration for below-fold elements; content stays visible in server HTML and for no-JS/reduced-motion visitors.
- **Text effects:** section headings split into letter spans that flip in 3D with a stagger when they enter the viewport. The accessible title stays as plain text; the animated glyphs are `aria-hidden` and only armed after hydration.

### Scroll-driven effects

- Native CSS `animation-timeline: view()` where supported (`@supports`) for slow image parallax, growing rules, and the experience timeline draw; static fallback otherwise.
- Top reading-progress bar driven by scroll position (`transform: scaleX`).
- Section heading oversized ghost indices with a growing hairline rule and letter-flip titles.

### Interactive effects

- Pointer-driven 3D tilt + spotlight on project, certificate, experience, skill, and about cards (fine pointers only; subtle strength caps).
- Magnetic primary CTAs with capped translation.
- Image hover zoom and a sheen sweep on project covers, the About portrait, and certificate previews.
- Sliding active pill and icon settle in the theme toggle. Theme changes use a circular View Transitions wipe from the button, with a JS overlay circle fallback for browsers without View Transitions.
- Underline, arrow, icon, and chip micro-interactions on nav links, social links, project cards, footer links, and skill chips.

### Motion preference

The site is motion-forward: animations are on by default for every visitor. A compact Motion toggle (footer and mobile menu) lets each visitor turn motion off or back on; the choice is stored in `localStorage`, applied before paint through `data-motion`, and survives language switches. The operating system's `prefers-reduced-motion` setting is not applied automatically (owner decision, 2026-12-21); the toggle is how a visitor opts out.

### Accessibility & Performance

- Motion turns off only after an explicit visitor choice: when the Motion toggle is set to reduced, every keyframe, scroll-driven effect, tilt, magnetic transform, and view transition is disabled; content renders in its final visible state.
- All motion uses transform, opacity, clip-path, or filter — never layout-triggering properties.
- Never hide essential content behind animation. Reveal wrappers and flip headings must be progressive enhancement: content renders visible in HTML/CSS without JavaScript, and no-JS or reduced-motion users see the full content immediately. Do not rely on client-side animation state to make content visible.
- Lighthouse LCP element (hero heading/portrait) never starts at `opacity: 0`.
- Continuous animations stay decorative, use `pointer-events: none`, and pause on hover/focus where they carry text.
- The Web Animations API controller reads the effective preference from `data-motion`, which stays in sync with stored choices.

---

## 10. Iconography

Use Lucide React.

- Standard size: 18–20px.
- Stroke width: 1.75–2.
- Consistent visual weight.

Use official brand SVGs only when necessary and permitted.

Every icon-only button must have an accessible label.

---

## 11. Imagery

### Profile

- Real professional cutouts: `public/images/profile/andre-portrait.webp` (base) and `public/images/profile/andre-dragon.webp` (silver-chrome dragon overlay), both 1400×1869 WebP with alpha, served through `next/image`. Full-resolution originals stay in the gitignored `source-assets/profile/`.
- Hero: the two layers share one container, `object-fit`, and `object-position`; a pointer-following feathered radial mask reveals the dragon cutout, with a full-swap toggle for touch and keyboard users.
- Static per-layer alignment is expressed with `--dragon-x`, `--dragon-y`, and `--dragon-scale` around a face anchor. Open `?debugPortrait=1` to overlay both cutouts with a labeled grid and readout (`base` and `dragon` modes isolate each layer).
- About: a separate side-profile beach portrait, `public/images/profile/andre-about-side.jpg` (1920×1532), shown in the same 16:10 frame as before with the face centered.
- Optimized formats (AVIF/WebP) delivered by Next.js image optimization.
- Natural appearance.
- Appropriate alt text; the decorative overlay is `aria-hidden` with an empty alt.

### Projects

- Real screenshots or product imagery.
- Published covers live at `public/images/projects/<slug>/cover.jpg` (2000×1125 JPEG resized from the original 6000×3375 posters, which are kept in gitignored `source-assets/projects/`).
- Verified project posters are 16:9 (2000×1125); cards, the flagship, and case-study heroes use a 16:9 frame so the full composition stays visible.
- Never scale a poster beyond a 1.02 hover zoom or apply parallax to it: the project name and logo sit near the edges. Keep motion on the surrounding card (tilt, spotlight, sheen, overlay label) instead.
- Device mockups only when they improve understanding (the owner-provided posters include three phone mockups each).
- CekGizi and Sign Language Learning Website keep the honest typographic fallback until real screenshots are supplied.

### Certificates

- Preserve original certificate readability: PNG screenshots are published under `public/images/certificates/` with clean slug filenames matching the credential IDs.
- Avoid destructive cropping; previews use `object-top` in the card and `object-contain` in the lightbox.
- Use optimized previews via `next/image`.
- Link to the original credential on dicoding.com.

### Design

- Owner-provided SOLIDWORKS and AutoCAD PNG screenshots live under `public/images/design/solidworks/` and `public/images/design/autocad/`; they are published at their original resolution and never re-encoded or cropped.
- Posters live under `public/images/design/poster/` as 2000×2828 WebP derivatives (quality 90) of the 4961×7016 PNG originals, which stay in the gitignored `source-assets/design/poster/` so visitors do not download ~21 MB. Their real printed titles are used for alt text.
- Figma project screens live under `public/images/design/figma/<slug>/` as original PNG exports renamed `01-...` through `12-...` in screen order, with a README.md per project recording the screen order and static-only status. The duplicate LaporAja home export is kept outside the public build in `source-assets/design/figma/laporaja-app/`, leaving 12 unique screens per project.
- Gallery cards, album stage, and lightbox use `object-contain` for Figma screens and posters and `unoptimized` for full-size images so they stay sharp; the Figma filmstrip thumbnails use small optimized previews, and the decorative side previews in album cards use quality 90.
- Teaser cards use `object-cover` inside a 4:3 frame for image works and the layered album stage for Figma; the `/design` gallery renders the intrinsic aspect ratio.
- Every work carries a visible category badge; alt text names the category and work number, or the real poster title, without inventing a title.
- Source links: each category's owner-supplied `README.md` (SOLIDWORKS, AutoCAD, poster, Figma, Art) is the single source for download and design URLs, read into typed `downloadUrl` / `figmaUrl` fields in `content/design.ts` and `content/art.ts` (`content/links.ts` builds the Drive view URLs). Figma links are keyed by project; the Puskesmas Online URL originally listed under `habify-app` belongs to `puskeshat-app`.
- No link is invented or de-duplicated: repeated URLs stay as supplied, and the SOLIDWORKS file's unmatched entry 14 is documented in its README instead of being attached to the wrong work.
- No placeholder works or empty category filters are shown.

### Audio

- Owner-provided tracks live in `public/audio/`; only audio with distribution rights may be committed.
- The hero vinyl button never autoplays, starts at a modest volume, and exposes play/pause with an accessible label.
- The disc spins only while playing and stops under reduced motion; audio remains available.
- The vinyl image is a cropped, optimized WebP under `public/images/music/`.

Never invent screenshots or imply an illustration is a real product screenshot.

---

## 12. Responsive Behavior

Breakpoints:

- sm: 640px.
- md: 768px.
- lg: 1024px.
- xl: 1280px.

Requirements:

- Mobile-first.
- Hero stacks naturally.
- Navbar becomes a mobile menu.
- Images resize without distortion.
- No horizontal scrolling.
- Touch targets at least 44×44px.
- Typography remains readable.
- Project cards adapt to available width.

Test:

- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.

---

## 13. Accessibility

Target WCAG 2.2 AA.

Checklist:

- Skip-to-content link.
- One primary H1 per page.
- Logical heading hierarchy.
- Semantic HTML.
- Keyboard-accessible controls.
- Visible focus states.
- Meaningful image alt text.
- Accessible dialogs.
- Sufficient contrast.
- Reduced motion support.
- Accessible mobile menu.
- No color-only state communication.

---

## 14. Tone of Voice

Use first person.

Writing should be:

- Direct.
- Human.
- Clear.
- Confident without exaggeration.
- Technical when relevant.
- Concise.

Avoid:

- "Passionate developer."
- "Guru."
- "Ninja."
- Empty marketing statements.
- Unsupported claims.

Show what was built and why it matters.

---

## 15. Final Visual Quality Gate

A page is not complete simply because it renders correctly.

Before approval, verify:

- Strong hierarchy.
- Balanced spacing.
- Consistent typography.
- Clear visual identity.
- Distinctive section composition.
- Appropriate imagery.
- Correct responsive behavior.
- Smooth interactions.
- Accessible states.
- No generic template appearance.

When a visual issue exists, refine the implementation before proceeding.

---

## 16. Internationalization (EN / ID)

English is the default language at `/`; Indonesian is served from `/id`. The language switcher appears in the desktop header, the mobile menu, and the footer, and it preserves the current path and hash.

Rules:

- All UI text comes from `messages/en.json` and `messages/id.json`.
- All owner content comes from `content/en` or `content/id` through `getContent(locale)`.
- Do not translate proper names, project titles, official certificate titles, issuer names, technology names, credential IDs, URLs, or slugs.
- Format dates with the active locale (`Intl.DateTimeFormat`).
- Indonesian copy often runs longer than English. Layouts must not truncate essential text, overlap controls, or overflow horizontally at 360–1440px.
- Every page keeps a canonical URL plus `hreflang` alternates for `en`, `id`, and `x-default`.
- The language switcher is a labeled control with visible pressed state and a 44px touch target.
- Translations are drafted by the agent and reviewed by the owner; do not add a machine-translation disclaimer to the interface.
