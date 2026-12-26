    # CONTENT.md — Personal Profile & Portfolio Content

    **Owner:** Andre Robert Silitonga  
    **Version:** 1.0  
    **Purpose:** Single source of truth for personal website content.

    > Important: This document contains known information and clearly marked missing information. Never invent details to fill incomplete fields. The owner must verify all content before publication.
>
> Indonesian translations are drafted in `content/id/` and await owner review. This file remains the English source of truth.

    ---

    ## 1. Personal Profile

    ### Identity

    - **Full name:** Andre Robert Silitonga
    - **Display name:** Andre
    - **Professional title:** Mechatronics Engineering Student & Software Developer
    - **Tagline:** Building thoughtful digital products through software, engineering, and continuous learning.
    - **Location:** Batam, Indonesia
    - **Institution:** Politeknik Negeri Batam
    - **Program:** D4 Teknik Mekatronika
    - **Availability:** Open to internship, freelance, and full-time opportunities
    - **Professional email:** andresilitonga1101@gmail.com
    - **Profile photograph:** `public/images/profile/andre-portrait.webp` (base cutout) with `public/images/profile/andre-dragon.webp` as the hero lens overlay; `public/images/profile/andre-about-side.jpg` (1920×1532) for the About card
    - **CV:** `public/cv/andre-cv.pdf` (not yet provided)

    ### Short Bio

    I am a Mechatronics Engineering student at Politeknik Negeri Batam with a strong interest in software development, artificial intelligence, and digital products.

    I enjoy exploring how technology can solve practical problems through thoughtful engineering and software implementation.

    My interests include mobile application development, AI-powered applications, and building useful digital experiences.

    I am continuously learning, experimenting, and improving my ability to turn ideas into working products.

    ### Extended Biography

    I am a Mechatronics Engineering student at Politeknik Negeri Batam with a strong interest in software development, AI, and digital products. I enjoy exploring how technology can solve practical problems, from mobile apps and AI integration to assistive technology that combines hardware and software.

    Over the past year, I have been building personal projects to turn ideas into working applications. I learned that building a useful product is not only about code, but also about understanding the problem, designing the experience, and being honest about limitations.

    I am still at the beginning of my journey, but I am committed to continuous learning and improving the tools I build. My long-term goal is to develop technology that is practical, accessible, and thoughtfully engineered, tools that genuinely help people.

    ### Current Focus

    - Software development.
    - Mobile and web applications.
    - Artificial intelligence integration.
    - Digital product development.
    - Software engineering fundamentals.

    ### Interests

    - Technology.
    - Software architecture.
    - AI applications.
    - Product design and UI/UX.
    - Art.
    - Music.
    - Engineering and problem-solving.
    - Continuous learning.

    ### Personal Facts

    
    - Based in Batam, Indonesia.
    - Studying D4 Teknik Mekatronika at Politeknik Negeri Batam.
    - Interested in software development, AI, and digital products.
    - Enjoys learning by building real projects.
    - Currently exploring mobile apps, web development, and AI integration.

    ---

    ## 2. Social Links

    | Platform | URL |
    |---|---|
    | GitHub | https://github.com/andrest1101 |
    | LinkedIn | https://www.linkedin.com/in/andre-robert-989087369?utm_source=share_via&utm_content=profile&utm_medium=member_android |
    | Email | andresilitonga1101@gmail.com |
    | Instagram | https://www.instagram.com/l.andre_evi?hvrq=MXI3Nml0bDlhd2IwZA==|
    | X | - |
    | Personal domain | - |

    Do not render empty social links.

    ---

    ## 3. Projects

    Project statuses and descriptions must reflect the actual implementation at publication time.

    Display order on the site is defined by the `projects` arrays in `content/en/projects.ts` and `content/id/projects.ts` (Sigap Netra is currently first). The section numbers below are documentation labels, not the site order.

    ### Project 1 — CekGizi

    - **Slug:** `cek-gizi`
    - **Title:** CekGizi
    - **Featured:** true — proposed
    - **Status:** In development / refinement
    - **Category:** Mobile Application / AI / Health Education
    - **Role:** Mobile App Developer
    - **Period:** September 2026 – January 2027 (confirmed by owner)
    - **Technology:** Flutter, Supabase, SQL, Supabase Edge Functions, AI integration. Verify the final implementation before publishing.

    #### Overview

    CekGizi is a child nutrition education and monitoring application designed to help parents better understand their children's nutritional development and food choices.

    The application focuses on making nutrition-related information easier to understand through accessible digital experiences.

    #### Problem

    Parents may find it difficult to consistently understand children's nutritional development and evaluate the nutritional quality of everyday meals.

    #### Proposed Solution

    Provide an educational and monitoring experience that combines child growth records, food-related information, and AI-assisted meal analysis.

    #### Potential Features

    Only include features that are actually implemented:
    - Child growth monitoring.
    - Weight and height records.
    - Food photo analysis.
    - Nutrition-related educational content.
    - Recipe information.
    - AI-powered nutrition assistant.
    - Meal-related recommendations.

    #### Personal Contributions

    [NEEDS INPUT]

    Describe exactly what Andre implemented:
    - UI/UX.
    - Flutter development.
    - Supabase integration.
    - Database design.
    - Edge Functions.
    - AI integration.
    - Other contributions.

    #### Challenges and Solutions

    - **AI integration security:** Moved Gemini calls to Supabase Edge Functions so the API key never lives in the app.
    - **Nutrition data accuracy:** Extracted Permenkes 2/2020 SD tables programmatically from the official PDF, with validation and anchor tests.
    - **Growth classification:** Implemented z-score and categories with out-of-range handling to avoid misleading labels.
    - **Safety warnings:** Added curated food safety rules with `reviewed_by: null` to remain honest about content review status.
    - **Auth complexity:** Reworked error mapping and guest-session handling to avoid data loss during failed login attempts.

    #### Results and Impact

    - End-to-end AI meal scanning and nutrition chat verified on physical device.
    - Growth chart and z-score verified against official Permenkes tables.
    - Offline-first behavior for reference tables and recipes.

    Do not invent user counts, health outcomes, or validation results.

    #### Links

    - Live demo: [NEEDS INPUT]
    - Repository: https://github.com/andrest1101/cek-gizi
    - Demo video: [NEEDS INPUT]

    #### Screenshots

    ```text
    public/images/projects/cek-gizi/
    └── cover.jpg (2000×1125, derived from the 6000×3375 original)
    ```

    ---

    ### Project 2 — Sigap Netra

    - **Slug:** `sigap-netra`
    - **Title:** Sigap Netra
    - **Featured:** true — proposed
    - **Status:** Developed / UI refinement
    - **Category:** Assistive Technology / AI / IoT
    - **Role:** IoT Developer & Mobile App Developer
    - **Period:** September 2026 – February 2027 (confirmed by owner)
    - **Technology:** Flutter, embedded hardware, AI/computer vision components, and communication technology. Verify exact components before publication.

    #### Overview

    Sigap Netra is an assistive technology project designed to support visually impaired users through smart glasses and a companion mobile application.

    The project combines software, embedded technology, and AI-related capabilities to provide an accessible user experience.

    #### Problem

    Visually impaired people can encounter challenges when identifying and understanding objects and information in their surroundings.

    #### Proposed Solution

    Develop a smart-glasses system supported by a companion application that provides device interaction and relevant information to the user.

    #### Potential Features

    Include only verified implemented features:
    - Companion mobile application.
    - Smart-glasses device connection.
    - Device status and configuration.
    - Object recognition.
    - Description or validation of detected objects.
    - Detection history.

    #### Personal Contributions

    - Mobile application development (Flutter).
    - Device-to-app communication and data flow.
    - Backend/database implementation for detection history.
    - AI integration on the device side.
    - UI/UX for the companion app.
    - Testing and documentation.

    Specify:
    - Application development.
    - Device communication.
    - Backend or database implementation.
    - AI integration.
    - UI/UX.
    - Testing and documentation.

    #### Challenges and Solutions

    - Low-latency sync: Designed the pipeline so detection results reach the app in under 5 seconds.
    - Hardware-software integration: Coordinated embedded detection output with the Flutter app through a shared backend.
    - Accessibility: Focused on clear, simple UI for visually impaired users and their companions.

    #### Results and Impact

    - Working prototype of smart glasses and companion app.
    - Detection results delivered to the app with low latency.
    - Verified on physical device.

    #### Links

    - Live demo: [NEEDS INPUT]
    - Repository: App: https://github.com/andrest1101/sigap-netra | Device: https://github.com/andrest1101/sigap-netra-device
    - Demo video: [NEEDS INPUT]

    #### Screenshots

    ```text
    public/images/projects/sigap-netra/
    └── cover.jpg (published, 2000x1125)
    ```

    ---

    ### Project 3 — LiterasiAI

    - **Slug:** `literasi-ai`
    - **Title:** LiterasiAI
    - **Featured:** true — proposed
    - **Status:** Completed / portfolio-ready
    - **Category:** AI / Education / Mobile Application
    - **Role:** Mobile App Developer
    - **Period:** August 2026 – November 2026
    - **Technology:** Flutter, Firebase/Firestore, and AI integration. Verify the final implementation.

    #### Overview

    LiterasiAI is an application concept focused on improving AI literacy and helping users evaluate potentially misleading or false information.

    #### Problem

    People encounter large amounts of online information and may struggle to evaluate the reliability of claims.

    #### Proposed Solution

    Provide an accessible digital experience that helps users examine information and understand potential misinformation.

    #### Features

    Quick Check for text, image, and URL claims.

    - Verdict display with confidence, explanation, and suggestion.
    - AI Chat Assistant for digital literacy questions.
    - History of checks with filters.
    - Share result card as image.
    - Curated trending hoax examples.
    - Learning modules with quizzes.
    - Literacy score and gamification.
    - Offline demo mode and BYOK option.

    #### Personal Contributions

    - Product definition: PRD, AGENTS.md, UIUX guidelines.
    - Flutter development: UI/UX, Riverpod state management, routing.
    - AI integration: Gemini API for text, image, and URL analysis.
    - Firebase integration: Auth, Firestore for history.
    - Domain logic: verdict mapping, confidence handling, educational content.
    - Testing and documentation.

    #### Challenges and Solutions

    - AI accuracy: Added structured output and fallback verdicts for unclear cases.
    - Offline mode: Provided a demo mode so the app remains usable without an API key.
    - Image handling: Used Gemini Vision for screenshot-based claims.
    - Error handling: Mapped API errors to user-friendly messages.

    #### Results

    - Working app with text, image, and URL verification.
    - Chat assistant and learning modules functional.
    - Verified on physical device.

    #### Links

    - Live demo: [NEEDS INPUT]
    - Repository: https://github.com/andrest1101/literasi-ai
    - Demo video: [NEEDS INPUT]

    #### Screenshots

    ```text
    public/images/projects/literasi-ai/
    └── cover.jpg (published, 2000x1125)
    ```

    ---

    ### Project 4 — Dompetku

    - **Slug:** `dompetku`
    - **Title:** Dompetku
    - **Featured:** false
    - **Status:** Completed / portfolio-ready
    - **Category:** Finance / Mobile Application
    - **Role:** Mobile App Developer
    - **Period:** August 2026 – November 2026
    - **Technology:** Flutter, Riverpod, Firebase Auth, Firestore (derived from confirmed contributions; original field was `[NEEDS INPUT]`)

    #### Overview

    Dompetku is a personal finance application project.

    #### Problem

    Students and young adults often lose track of small, frequent expenses and struggle to understand where their money goes.

    #### Solution

    Provide a fast, simple money-tracking experience with budget alerts, savings targets, and clear summaries.

    #### Features

    - Income and expense recording.
    - Budget limit and overspending alerts.
    - Savings goals with fund allocation.
    - History with grouping, search, and filters.
    - Export to CSV.
    - Dark mode and privacy mode.
    - Onboarding and avatar selection.
    - Archived savings goals.

    #### Personal Contributions

    - Product definition and UI/UX design.
    - Flutter development with Riverpod.
    - Firebase Auth and Firestore integration.
    - Domain logic for budget and savings calculations.
    - Testing and documentation.

    #### Challenges and Results

    - Fast input: Designed a quick-add flow to reduce friction in recording transactions.
    - Data consistency: Used transactions for savings allocation to keep balances consistent.
    - Result: Working app with 69 automated tests passing.

    #### Links

    - Live demo: [NEEDS INPUT]
    - Repository: https://github.com/andrest1101/dompetku-app

    #### Screenshots

    ```text
    public/images/projects/dompetku/
    └── cover.jpg (published, 2000x1125)
    ```

    ---

    ### Project 5 — Sign Language Learning Website (ongoing)

    - **Slug:** `sign-language-learning`
    - **Title:** Sign Language Learning Website
    - **Featured:** false
    - **Status:** In development
    - **Category:** Web Development / Education / Accessibility
    - **Role:** [NEEDS INPUT]
    - **Period:** [NEEDS INPUT]
    - **Technology:** [NEEDS INPUT]

    #### Overview

    A website project intended to support learning sign language and improve communication accessibility.

    #### Problem

    Communication barriers can make interactions more difficult between people who use sign language and people who are unfamiliar with it.

    #### Solution

    [NEEDS INPUT]

    #### Features

    [NEEDS INPUT]

    #### Personal Contributions

    [NEEDS INPUT]

    #### Results

    [NEEDS INPUT]

    #### Links

    - Live demo: [NEEDS INPUT]
    - Repository: [NEEDS INPUT]

    #### Screenshots

    ```text
    public/images/projects/sign-language-learning/
    └── (no screenshots yet - the site uses the typographic fallback)
    ```

    ---

    ## 4. Experience and Activities

    Only publish verified roles and achievements.

    ### Education

    **Politeknik Negeri Batam**

    - Program: D4 Teknik Mekatronika
    - Location: Batam, Indonesia
    - Period: [NEEDS INPUT — start year and expected graduation]
    - GPA: [NEEDS INPUT — optional]
    - Relevant coursework: [NEEDS INPUT]

    ### Student Projects and Programs

    **PKM-KC — Smart Glasses for Visually Impaired Users**

    - Organization: Batam State Polytechnic
    - Role: Team Lead & Developer
    - Period: Oktober 2026 - Oktober 2027 
    - Project type: Collaborative student project (PKM-KC).

    Description:

    A collaborative project developing smart glasses designed for visually impaired users. The device uses a thin, wearable form factor and is intended to detect objects and text in front of the user, then relay the results to a companion application.

    The project combines embedded hardware, computer vision, and a mobile application to support daily navigation and reading tasks.

    Personal Contributions:

    - Led the team as project lead, coordinating planning, task division, and delivery.
    - Developed the companion mobile application and the software integration.
    - Contributed to the device-to-app communication and detection result pipeline.
    - Supported testing and documentation.

    Important:
  - This is a collaborative PKM project.
    - Do not present it as an individual personal application.
    - Do not claim funding, awards, or competition results unless confirmed.

    ### Other Experience

    **Self-Initiated Software Projects**
    - Role: Developer & Product Designer
    - Period: 2026
    - Description: Designed and built multiple personal applications (CekGizi, LiterasiAI, Dompetku, Sigap Netra companion app, Sign Language Learning website) covering mobile development, AI integration, UI/UX design, and backend setup.
    - Tools: Flutter, Supabase, Firebase, Gemini API, Figma.

    **UI/UX Design (Figma)**
    - Role: UI/UX Designer
    - Description: Designed wireframes, user flows, and high-fidelity mockups for mobile and web applications.
    - Tools: Figma.

    **Graphic Design (Canva)**
    - Role: Graphic Designer
    - Description: Created posters and visual materials for academic and personal projects.
    - Tools: Canva.

    **Engineering Design (SolidWorks & AutoCAD)**
    - Role: Mechanical Designer
    - Description: Produced 3D models and technical drawings for mechatronics coursework and projects.
    - Tools: SolidWorks, AutoCAD.

    **Programming & Software Development**
    - Role: Developer
    - Description: Built mobile and web applications using Flutter, Dart, TypeScript, React/Next.js, Supabase, and Firebase. Integrated AI APIs and implemented domain logic with automated testing.
    - Tools: Flutter, Dart, TypeScript, Python, Supabase, Firebase, Git, GitHub, VS Code, OpenCode.

    ---

    ## 5. Skills

    Only list skills that can be explained and demonstrated in a technical discussion.

    ### Programming Languages

    Potential candidates:
    - Dart (Flutter development).
    - C (basic, from Mechatronics coursework).
    - C# (basic, from Mechatronics coursework).
    - TypeScript / JavaScript (Next.js, web development).

    ### Mobile Development

    - Flutter.
    - Dart.
    - Mobile UI/UX implementation.
    - Platform integration (camera, local notifications, share sheet).

    Verify proficiency for each item.

    ### Frontend Development

    Potential candidates:
    - React.
    - Next.js.
    - HTML.
    - CSS.
    - Tailwind CSS.
    - Responsive layout and accessibility basics.

    ### Backend Development

    Potential candidates:
    - Supabase.
    - Firebase.
    - Supabase Edge Functions.
    - REST API integration.
    - AI API integration via server-side proxy (Edge Functions).

    ### Database and Cloud

    Potential candidates:
    - PostgreSQL.
    - Supabase.
    - Firebase Firestore.
    - SQL migrations and schema design.

    ### AI and Machine Learning

    Potential candidates:
    - AI API integration (vision input).
    - Image-based AI features.
    - Computer vision concepts.
    - Prompt engineering for structured output.


    ### Tools and Workflow

    Potential candidates:
    - Git.
    - GitHub.
    - VS Code.
    - OpenCode (AI-assisted development).
    - Figma (UI/UX design).
    - Linux (basic usage).
    - LabVIEW. (basic, from Mechatronics coursework).
    - SolidWorks. (3D modeling and technical drawings).
    - AutoCAD  (2D & 3D drafting)
    - Canva (poster and visual design).

    Only publish tools the owner can discuss and demonstrate.

    ### Engineering Tools

    Potential candidates:
    - LabVIEW.
    - SolidWorks.
    - Electronics and embedded development tools.

    Verify current experience.

    ---

    ## 6. Certificates

    Verified certificates from Dicoding Indonesia. All certificate images are stored as `.png` in `public/images/certificates/`.

    ### Certificate 1

    - **Title:** Belajar Dasar Pemrograman Web
    - **Issuer:** Dicoding Indonesia
    - **Issue date:** 29 July 2021
    - **Credential URL:** https://www.dicoding.com/certificates/6RPN8W1V4Z2M
    - **Credential ID:** 6RPN8W1V4Z2M
    - **Category:** Web Development
    - **Image:** `public/images/certificates/dicoding-belajar-dasar-pemrograman-web.png`

    ### Certificate 2

    - **Title:** Belajar Dasar Data Science
    - **Issuer:** Dicoding Indonesia
    - **Issue date:** 27 April 2026
    - **Credential URL:** https://www.dicoding.com/certificates/JLX1V9DG5Z72
    - **Credential ID:** JLX1V9DG5Z72
    - **Category:** Data Science
    - **Image:** `public/images/certificates/dicoding-belajar-dasar-data-science.png`

    ### Certificate 3

    - **Title:** Belajar Dasar AI
    - **Issuer:** Dicoding Indonesia
    - **Issue date:** 28 February 2026
    - **Credential URL:** https://www.dicoding.com/certificates/0LZ0Y1L8NX65
    - **Credential ID:** 0LZ0Y1L8NX65
    - **Category:** Artificial Intelligence
    - **Image:** `public/images/certificates/dicoding-belajar-dasar-ai.png`

    ### Certificate 4

    - **Title:** Prompt Engineering untuk Software Developer
    - **Issuer:** Dicoding Indonesia
    - **Issue date:** 27 April 2026
    - **Credential URL:** https://www.dicoding.com/certificates/MEPJOQK8WZ3V
    - **Credential ID:** MEPJOQK8WZ3V
    - **Category:** AI / Prompt Engineering
    - **Image:** `public/images/certificates/dicoding-prompt-engineering-untuk-software-developer.png`

    ### Certificate 5

    - **Title:** Introduction to Financial Literacy
    - **Issuer:** Dicoding Indonesia
    - **Issue date:** 16 March 2026
    - **Credential URL:** https://www.dicoding.com/certificates/NVP7NOLKOZR0
    - **Credential ID:** NVP7NOLKOZR0
    - **Category:** Finance / Financial Literacy
    - **Image:** `public/images/certificates/dicoding-introduction-to-financial-literacy.png`

    ### Certificate 6

    - **Title:** Python: From Zero to Hero - Code Your Way to the Top
    - **Issuer:** Udemy
    - **Issue date:** 21 June 2024
    - **Credential URL:** https://ude.my/UC-1a06e5e7-9415-4a97-b8a3-f7da08d2058e
    - **Credential ID:** UC-1a06e5e7-9415-4a97-b8a3-f7da08d2058e
    - **Category:** Python / Programming
    - **Image:** `public/images/certificates/udemy-python-from-zero-to-hero.png`

---

## 7. Achievements

[NEEDS INPUT]

Include only verified awards, competition results, academic achievements, or recognized project outcomes. Do not fabricate numbers or rankings.

---

## 8. Testimonials

Optional. Only include a real quote with explicit permission from the person being quoted.

Template:

- **Quote:** [NEEDS INPUT]
- **Name:** [NEEDS INPUT]
- **Role:** [NEEDS INPUT]
- **Relationship to project:** [NEEDS INPUT]
- **Permission to publish:** [NEEDS INPUT]

If no testimonial is available, leave this section unpublished.

---

## 9. Brand Preferences

- **Visual direction:** Clean editorial, technical, premium.
- **Primary language:** English.
- **Theme:** Light and dark.
- **Accent:** Green, used sparingly.
- **Typography:** Space Grotesk / Geist with Geist Sans or Inter.
- **Profile image:** Professional real photograph.
- **Logo:** [NEEDS INPUT — optional].

### Websites for Inspiration

[NEEDS INPUT]

Optional. The implementation must not copy another website directly.

---

## 10. Publication Rules

Before publishing:

- Replace all required `[NEEDS INPUT]` fields.
- Verify dates and status for all projects.
- Verify personal contributions.
- Verify certificate credentials and URLs.
- Verify repository and live links.
- Add real screenshots (cover, 01, 02, 03) per project. Published covers use `public/images/projects/<slug>/cover.jpg` (resized to 2000px wide from the original 6000×3375 posters kept in gitignored `source-assets/projects/`). Sign Language Learning Website still uses the typographic fallback until screenshots are provided.
- Add the actual profile photograph at `public/images/profile/andre-portrait.webp` with the `andre-dragon.webp` overlay (done; 1400×1869 each, originals kept in gitignored `source-assets/profile/`).
- Add the CV at `public/cv/andre-cv.pdf`.
- Remove any claims that cannot be supported.

Optional information (testimonials, inspiration links, logo, Instagram/X) may remain unpublished.

The website must never expose private information merely to fill a section.

---

## 11. Design & Art Collections

Published works live under `public/images/design/` (SOLIDWORKS, AutoCAD, poster, Figma albums) and `public/images/art/`. The owner-supplied Drive and Figma links are recorded in `README.md` files next to each asset set and are the single source for the site's `downloadUrl` / `figmaUrl` fields.

### SOLIDWORKS

- 13 published works in gallery order: `design_1` to `design_7`, `design_8A` to `design_8E`, and `assembly_8A_to_8E`.
- `public/images/design/solidworks/README.md` lists 14 Drive links: `01` to `14`.
- Entries `11` and `12` share the same Drive file as supplied; entry `14` has no matching image in the folder yet, so it is not attached to any work.

### AutoCAD

- 8 published works: `design_1` to `design_8`.
- `public/images/design/autocad/README.md` lists 8 Drive links, one per work in gallery order.

### Posters

- 2 published posters: "Stop Distraksi Handphone" and "Cartesian: Mesin Kendali Konvensional Manual-Automatic System".
- `public/images/design/poster/README.md` lists 2 Drive links in gallery order.

### Figma

- 4 static UI albums: Habify (`habify-app`), LaporAja (`laporaja-app`), Puskeshat (`puskeshat-app`), Rupchain (`rupchain-app`).
- `public/images/design/figma/README.md` maps each project to its Figma design file. The Puskesmas Online file was originally written under the `habify-app` key by mistake; it belongs to `puskeshat-app`.
- Only exported screens are published. The site links to the Figma file ("View in Figma") but never claims a working prototype or app.

### Art

- 14 hand-drawn works: `art_01` to `art_14`.
- `public/images/art/README.md` lists 14 Drive links in gallery order. Entries `04` to `14` share the same Drive file as supplied.

### Publication Notes

- Drive and Figma links are published exactly as supplied; no URL is invented or silently de-duplicated.
- Before wider distribution, confirm the owner has permission to publish the poster content and the Figma mockups (which may contain names or sample data).
