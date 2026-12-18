# PRD — Andre's Personal Portfolio Website

**Document Type:** Product Requirements Document  
**Project:** Personal Portfolio Website  
**Owner:** Andre Robert Silitonga  
**Version:** 1.0  
**Status:** Approved Specification  
**Primary Language:** English  
**Target Framework:** Next.js App Router

---

## 1. Product Overview

### 1.1 Product Description

Build a professional personal portfolio website that represents Andre Robert Silitonga, a Mechatronics Engineering student with a strong focus on software development, artificial intelligence, and digital product development.

The website serves as a central digital identity where visitors can understand:

- Who Andre is.
- His educational background.
- His technical interests and capabilities.
- Software and technology projects he has developed.
- His individual contributions to collaborative projects.
- His experience, achievements, and certifications.
- How to contact him professionally.

The website must communicate a combination of engineering problem-solving, software development, and product-oriented thinking.

It should feel like a carefully designed digital product rather than a generic developer portfolio template.

### 1.2 Product Identity

**Full Name:** Andre Robert Silitonga

**Professional Positioning:** Mechatronics Engineering Student & Software Developer

**Suggested Tagline:**

"Building thoughtful digital products through software, engineering, and continuous learning."

**Location:** Batam, Indonesia

**Education:** D4 Mechatronics Engineering — Politeknik Negeri Batam

**Primary Interests:**

- Software engineering.
- Mobile and web application development.
- Artificial intelligence.
- Digital product development.
- Technology and engineering.

**Brand Personality:**

- Curious.
- Analytical.
- Technical.
- Practical.
- Continuously learning.
- Product-oriented.

The website must not present the owner as a senior engineer or experienced industry professional without evidence.

### 1.3 Domain

Preferred domain: `[NEEDS INPUT]`

The architecture must use a centralized site URL configuration so the domain can be changed without modifying multiple components.

### 1.4 Primary Language

English.

The content architecture must support adding Indonesian translations in a future release.

---

## 2. Product Goals

1. Create a strong and memorable first impression within five seconds.
2. Establish a clear professional identity.
3. Showcase three to six meaningful projects.
4. Present CekGizi as a potential flagship project.
5. Demonstrate actual technical contributions and problem-solving capabilities.
6. Present education, experience, achievements, and certifications.
7. Provide easy access to GitHub, LinkedIn, email, and CV.
8. Create a responsive and accessible experience across devices.
9. Establish a scalable foundation for future projects and career development.
10. Achieve excellent performance, accessibility, and SEO quality.

### 2.1 Success Criteria

The website should enable a visitor to answer these questions quickly:

- Who is Andre?
- What does he focus on?
- What has he built?
- What technologies does he use?
- What has he achieved?
- How can someone contact him?

---

## 3. Non-Goals — Version 1

The following features are intentionally excluded from v1:

- CMS or admin dashboard.
- User authentication.
- Database integration.
- Blog publishing system.
- Complex backend services.
- Visitor accounts.
- Comments and community features.
- Unnecessary third-party integrations.

Content will be managed through typed TypeScript files inside `/content`.

The architecture should allow a future MDX-based blog without requiring a complete redesign.

---

## 4. Target Audience

| Audience                | Primary Needs                                                                       |
| ----------------------- | ----------------------------------------------------------------------------------- |
| Recruiters              | Quickly understand background, skills, projects, education, and CV.                 |
| Hiring Managers         | Evaluate technical capabilities and actual contributions.                           |
| Technology Companies    | Understand interests, project experience, and problem-solving ability.              |
| Potential Collaborators | Review projects and discover shared interests.                                      |
| Developers              | Explore technical implementation, GitHub repositories, and project case studies.    |
| Academic Opportunities  | Evaluate technical curiosity, learning journey, and product development experience. |

---

## 5. Information Architecture

The website uses a hybrid structure: a comprehensive homepage with anchored sections and dedicated pages for project details.

### 5.1 Routes

| Route              | Purpose                                              |
| ------------------ | ---------------------------------------------------- |
| `/`                | Main portfolio homepage.                             |
| `/projects`        | Complete project collection with category filtering. |
| `/projects/[slug]` | Individual project case study.                       |
| `/certificates`    | Complete certificate gallery.                        |
| `/cv`              | CV download handler (serves the PDF, see FR8).      |
| Not Found          | Custom 404 page via `src/app/not-found.tsx` (HTTP 404). |

### 5.2 Homepage Sections

#### 1. Hero

Purpose: Communicate identity immediately.

Content:

- Full name.
- Professional positioning.
- One-sentence introduction.
- Professional photograph.
- View Projects CTA.
- Contact CTA.
- GitHub and LinkedIn links.
- Optional subtle animated visual.

The hero must prioritize clarity over decoration.

#### 2. About

Purpose: Explain background and professional interests.

Content:

- Short biography.
- Educational background.
- Current technical focus.
- Location.
- Interests.
- Personal approach to technology and learning.

Avoid unnecessarily long paragraphs.

#### 3. Featured Projects

Purpose: Present the strongest evidence of technical ability.

Show up to three featured projects that have verified content.

Initial candidates:

1. CekGizi.
2. Sigap Netra.
3. LiterasiAI.

The final selection must be based on project quality, implementation progress, and the owner's actual contribution. The homepage is data-driven: if fewer than three projects are verified as featured, show only the verified ones rather than inventing content.

Each card includes:

- Project thumbnail.
- Name.
- Short description.
- Development status.
- Technology tags.
- Project details link.
- Live demo link, when available.
- Repository link, when available.

#### 4. Experience & Achievements

Purpose: Present relevant experience and collaborative work.

Content may include:

- Academic projects.
- Research or development programs.
- Student organizations.
- Competitions.
- Internships.
- Freelance work.
- Other verified achievements.

Distinguish individual work from team achievements.

#### 5. Skills

Purpose: Present technical capabilities honestly.

Categories:

- Programming Languages.
- Frontend Development.
- Backend Development.
- Mobile Development.
- Database and Cloud.
- Development Tools.
- Engineering and Technical Tools.
- Professional Skills.

Do not use fake proficiency percentages or progress bars.

#### 6. Certificates

Purpose: Provide verifiable evidence of learning.

Each certificate includes:

- Certificate name.
- Issuing organization.
- Issue date.
- Credential URL, when available.
- Image preview.
- Relevant category.

Display up to six verified certificates on the homepage and link to the complete gallery. The homepage certificates section and its navigation link are hidden while no verified certificates exist; `/certificates` renders an honest empty state.

#### 7. Contact

Purpose: Convert interest into meaningful communication.

Content:

- Clear contact headline.
- Professional email.
- GitHub.
- LinkedIn.
- Optional additional social links.
- CV download.

Version 1 uses direct email and social links.

A contact form is postponed to v1.1.

#### 8. Footer

Content:

- Owner's name.
- Copyright year.
- Social links.
- Back-to-top action.
- Short closing statement.

---

## 6. Project Case Study Requirements

Each project detail page must communicate more than a list of features.

### Section Template

Each project detail page is rendered from a shared case-study template. A section is rendered only when verified content for it exists. Sections without verified content are omitted rather than filled with placeholders.

Template sections:

1. Project Overview.
2. Problem Statement.
3. Motivation and Objectives.
4. Proposed Solution.
5. Key Features.
6. Personal Role and Contributions.
7. Technology Stack.
8. Architecture or Technical Implementation.
9. Challenges and Solutions.
10. Development Process.
11. Results and Current Status.
12. Screenshots or Visual Documentation.
13. Repository and Live Demo Links.
14. Related Projects.

Not every project needs every section. Render only sections whose information is verified and available.

Never invent:

- User counts.
- Revenue.
- Performance metrics.
- Awards.
- Adoption statistics.
- Customer feedback.
- Completion claims.

Clearly distinguish between planned, implemented, tested, and deployed features.

---

## 7. Functional Requirements

### FR1 — Theme Management

- Support light, dark, and system themes.
- Persist the selected preference.
- Avoid theme flashes during page initialization.
- Provide accessible theme controls.

### FR2 — Navigation

- Sticky navigation.
- Active-section indication on the homepage.
- Responsive mobile navigation.
- Keyboard accessibility.
- Working navigation links.

### FR3 — Motion

- Subtle scroll-triggered reveals.
- Hover and tap feedback.
- Respect `prefers-reduced-motion`.
- Avoid unnecessary animation.

### FR4 — Typed Content

Projects, certificates, skills, education, and experience must come from typed content modules.

### FR5 — Project Filtering

The `/projects` page must support filtering by project category. A project may belong to multiple categories.

Filters must work without requiring a backend.

### FR6 — Certificate Gallery

- Display certificate previews.
- Support a lightbox or accessible dialog.
- Keyboard navigation.
- Escape key to close.
- Focus management.

### FR7 — Contact

Version 1:

- Email link.
- Copy email action.
- Social links.

Version 1.1:

- Validated contact form.
- Spam protection.
- Email delivery provider.

### FR8 — CV

- Provide a downloadable PDF.
- Use a stable `/cv` route implemented as a server route handler that returns the PDF as an attachment.
- Include a clear download action.
- Do not expose a broken or missing file. If the PDF is not configured, the route returns 404 and CV download CTAs are hidden across the UI.

### FR9 — SEO

- Per-page metadata.
- OpenGraph.
- Twitter card metadata.
- Sitemap.
- Robots configuration.
- Canonical URLs.
- JSON-LD Person schema.

### FR10 — Analytics

Integrate privacy-conscious Vercel Analytics and Speed Insights only after deployment is ready (Phase 11). Gate them behind an environment flag so development and preview builds do not load analytics scripts.

### FR11 — Error Handling

- Custom not-found page.
- Graceful handling of missing project content.
- No broken images or links.
- Meaningful empty states.

---

## 8. Non-Functional Requirements

### Performance

Targets:

- Lighthouse Performance: 95+.
- LCP: under 2.5 seconds, with a stretch target below 2 seconds.
- CLS: below 0.1.
- Minimal client-side JavaScript.
- Optimized images.
- Optimized font loading.

### Accessibility

Target: WCAG 2.2 AA.

Requirements:

- Semantic HTML.
- Keyboard accessibility.
- Visible focus indicators.
- Proper heading hierarchy.
- Meaningful alternative text.
- Sufficient contrast.
- Reduced motion support.
- Accessible dialogs and navigation.

### Responsiveness

Test at:

- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.

No horizontal overflow is allowed.

### Security

- No secrets in client-side code.
- Environment variables for private integrations.
- No unnecessary external scripts.
- Validate external URLs and user-provided content where applicable.

### Maintainability

- Reusable components.
- Typed content.
- Clear project structure.
- Consistent naming.
- Minimal unnecessary dependencies.

---

## 9. Visual Quality Requirements

The website must not look like a generic AI-generated portfolio.

Required characteristics:

- Strong typography.
- Clear hierarchy.
- Intentional whitespace.
- Distinctive hero composition.
- Editorial layout variation.
- High-quality project imagery.
- Consistent visual identity.
- Subtle interactions.
- Excellent mobile composition.

Do not prioritize decorative effects over content.

The design must remain recognizable even when animations are disabled.

---

## 10. Success Metrics

A release is considered successful when:

- All required routes work.
- No placeholder personal claims remain.
- All displayed information is verified.
- All navigation and project links work.
- No critical console errors exist.
- No major accessibility violations remain.
- Mobile and desktop layouts are verified.
- Lighthouse target is achieved or remaining limitations are documented.
- The website is deployed with HTTPS.
- The custom domain works.

---

## 11. Milestones

See `TASKS.md`.

Every phase requires verification and owner approval before proceeding.

---

## 12. Future Roadmap

### v1.1

- Contact form.
- Indonesian translation.
- Additional project content.
- Better social sharing metadata.

### v2

- MDX blog.
- Technical articles.
- Project changelog.
- More detailed learning journey.
- Optional content management workflow.

---

## 13. Open Items

These details must be confirmed before launch:

- Custom domain.
- Professional email.
- GitHub URL.
- LinkedIn URL.
- Final profile photograph.
- CV PDF.
- Project repository links.
- Project screenshots.
- Verified certificates.
- Exact project dates and contributions.
- Final featured project selection.
