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
5. Motion provides feedback, not noise.
6. Every section has its own visual purpose.
7. Mobile layouts are intentionally composed.
8. Project imagery must communicate real work.

### Avoid

- Generic purple-blue gradients.
- Excessive glassmorphism.
- Repetitive card layouts.
- Overly rounded containers everywhere.
- Stock illustrations.
- Fake dashboard metrics.
- Excessive floating decorations.
- Heavy parallax.
- Continuous background animation.
- Unnecessary 3D effects.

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
- Contact.

Link behavior:

- Navbar items are homepage section anchors (`/#about`, `/#projects`, `/#experience`, `/#certificates`, `/#contact`). On the homepage they scroll smoothly to the section and indicate the active section.
- Dedicated pages (`/projects`, `/certificates`, `/cv`, project case studies) are reached through section CTAs, cards, and the footer.
- Navbar items without an available target section are hidden. For example, the Certificates item is hidden while no verified certificates exist.
- On subpages, the same anchor links navigate back to the homepage section.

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

Visual treatment:

- Clear typography.
- One subtle technical decorative element.
- No large generic gradient blob.
- Avoid excessive animations.

### 6.3 About

Use an editorial two-column layout.

Left:

- Biography.
- Educational background.
- Technical interests.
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

### 6.8 Contact

Visual direction:

- Strong closing headline.
- Prominent email link.
- Copy email action.
- Social links.
- CV download.

Keep it simple and direct.

### 6.9 Footer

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

- Image ratio: 16:10.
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

Use `motion/react`.

### Principles

Motion must explain hierarchy and provide interaction feedback.

### Defaults

- Duration: 0.4–0.65 seconds.
- Ease: `[0.22, 1, 0.36, 1]`.
- Small stagger: 0.06–0.1 seconds.

### Reveal

- Opacity from 0 to 1.
- TranslateY from 12–16px to 0.
- Once per viewport entry.

### Hover

- Small card lift.
- Subtle image scale.
- Link underline animation.

### Accessibility

- Respect reduced motion.
- Avoid large translations.
- Do not animate layout-heavy properties.
- Never hide essential content behind animation. Reveal wrappers must be progressive enhancement: content renders visible in HTML/CSS without JavaScript, and no-JS or reduced-motion users see the full content immediately. Do not rely on client-side animation state to make content visible.

Use MotionConfig with user reduced-motion preference.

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

- Real professional photograph.
- Square or portrait crop.
- WebP or AVIF.
- Natural appearance.
- Appropriate alt text.

### Projects

- Real screenshots or product imagery.
- Consistent presentation.
- 16:10 ratio where appropriate.
- Device mockups only when they improve understanding.

### Certificates

- Preserve original certificate readability.
- Avoid destructive cropping.
- Use optimized previews.
- Link to the original credential when available.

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
