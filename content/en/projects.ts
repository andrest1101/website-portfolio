import type { Project } from "@/types/content";

/**
 * Project content sourced from CONTENT.md.
 *
 * Only owner-confirmed fields are populated. Fields still marked `[NEEDS INPUT]`
 * in CONTENT.md stay undefined and are omitted from the related views.
 */
export const projects: Project[] = [
  {
    slug: "sigap-netra",
    title: "SIGAP-NETRA",
    summary:
      "Smart glasses that read money and text aloud for visually impaired users, plus a Flutter companion app that lets caregivers monitor the device and validate its readings from anywhere.",
    overview:
      "SIGAP-NETRA is a team project to build smart glasses that read money and text aloud for visually impaired users. The glasses run on a MaixCAM with on-device object detection for money, OCR for text and menus, and a LiDAR distance sensor, and they speak each result through a headset. My part is the companion software: a Flutter app, a Firebase cloud layer, and a telemetry client on the device. Together they let a caregiver check the glasses from any network, validate each reading, browse the history, and set up Wi-Fi by showing a QR code to the glasses' camera.",
    status: {
      label: "Working prototype · refining the UI",
      stage: "in-development",
    },
    categories: ["Assistive Technology", "IoT", "Mobile", "AI", "Accessibility"],
    featured: true,
    role: "IoT Developer & Mobile App Developer",
    period: "September 2026 – February 2027",
    problem:
      "Visually impaired users rely on fast, clear spoken readings of the money and text around them. Their caregivers, meanwhile, have no easy way to check that the device is working, confirm whether a reading is correct, or keep it connected. The earlier companion app only worked when the phone and the glasses were on the same network.",
    motivation:
      "Caregivers had no way to know whether the glasses were working or reading correctly, and the team had no field data on how accurate the model really was. The app closes both gaps.",
    solution:
      "I rebuilt the companion app in Flutter and moved the data to the cloud. Firestore carries realtime device status and reading history, so the app works across networks. Caregivers confirm or reject each reading with one tap, which doubles as field data on real-world accuracy. The glasses stay independent: reading and speaking never depend on the internet, and the cloud only handles monitoring and validation.",
    features: [
      "Realtime device status across networks",
      "Money and text readings with distance",
      "One-tap validation (match or mismatch) with undo",
      "Detection history grouped by day, with filters",
      "Accuracy statistics and charts",
      "CSV export",
      "Wi-Fi setup via QR code",
      "Remote commands (sync, volume, confidence threshold)",
      "Event and error log",
      "Opt-in image upload for validation",
    ],
    plannedFeatures: [
      "Automatic validation based on confidence, kept separate from human validation",
      "Per-class accuracy reports to guide model retraining",
      "Low-battery and offline alerts",
      "Text-to-speech inside the app",
      "Over-the-air model updates",
      "Multi-device pairing",
      "Push notifications",
    ],
    contributions: [
      "Rebuilt the companion app in Flutter, based on an earlier Kotlin version.",
      "Designed the Firestore data model and security rules.",
      "Wrote the device-side telemetry client in Python for the MaixCAM (heartbeat, readings, events, remote commands) and a PC device simulator.",
      "Built the validation flow, history, statistics, and QR-based Wi-Fi setup.",
      "Designed the app's UI/UX on a Material 3 design system.",
      "Tested across networks and documented the architecture.",
    ],
    stack: [
      "Flutter",
      "Firebase / Firestore",
      "Python (MaixPy)",
      "MaixCAM",
      "LiDAR",
      "Computer vision (YOLO, OCR)",
    ],
    architecture:
      "The glasses write to Firestore over HTTPS from a dedicated device account, so no custom server or message broker is needed. The Flutter app listens to Firestore snapshots in realtime and writes back only validation status and commands, which the glasses poll every 10 seconds. Security rules are deny-by-default, and each side can only write its own fields.",
    challenges: [
      {
        challenge: "Cloud without slowing the glasses",
        solution:
          "Kept reading and speaking fully on the device. Telemetry runs in a separate thread, with a capped offline queue that syncs when the internet returns.",
      },
      {
        challenge: "Low-latency sync",
        solution:
          "Designed the pipeline around a target of under 5 seconds (P95) from glasses to app.",
      },
      {
        challenge: "Zero-cost cloud",
        solution:
          "With a limited budget, everything runs on Firebase's free tier: no custom server, throttled writes, limited queries, and polling instead of MQTT.",
      },
      {
        challenge: "Privacy by design",
        solution:
          "No video, audio, or location is ever collected. Reading thumbnails are uploaded only with explicit opt-in and kept small.",
      },
      {
        challenge: "Compatibility with existing hardware",
        solution:
          "Kept the QR format and device behavior compatible with the firmware that was already working.",
      },
    ],
    developmentProcess: [
      "I started with a discovery phase on the existing Kotlin app and firmware, because the QR format and data fields had to stay compatible with what already worked. The cloud layer, device client, and app were then built in stages, with a cross-network test (glasses on one network, app on another) as the main acceptance check.",
    ],
    results: [
      "A working prototype of the glasses and companion app.",
      "Detection results reach the app with low latency.",
      "Tested on a physical device.",
    ],
    cover: {
      src: "/images/projects/sigap-netra/cover.jpg",
      alt: "SIGAP-NETRA companion app shown on three phone screens: home dashboard, detection history, and device status controls",
      width: 2000,
      height: 1125,
    },
    gallery: [
      {
        src: "/images/device/device-sigap-netra.jpeg",
        alt: "SIGAP-NETRA smart-glasses prototype: a white 3D-printed enclosure with a head strap, a round camera lens, and a small sensor module on the front, resting on a wooden table",
        width: 1280,
        height: 720,
      },
    ],
    links: {
      repository: "https://github.com/andrest1101/sigap-netra",
      extra: [
        {
          label: "Device repository",
          href: "https://github.com/andrest1101/sigap-netra-device",
        },
      ],
    },
  },
  {
    slug: "cek-gizi",
    title: "CekGizi",
    summary:
      "A child nutrition app for parents of toddlers. Meal photos become a food-group checklist, growth follows official standards, and an AI assistant answers nutrition questions within clear safety limits.",
    overview:
      'CekGizi is a Flutter app for parents of children aged 6 to 59 months, built as an educational and monitoring tool rather than a diagnostic one. A meal photo becomes a daily "plate" of food groups, growth is plotted with z-scores from Permenkes 2/2020, curated recipes are a tap away, and a bounded AI assistant answers general nutrition questions. Reference tables, growth calculations, and recipes work offline.',
    status: {
      label: "In active development",
      stage: "in-development",
    },
    categories: ["Mobile", "AI", "Health"],
    featured: true,
    role: "Mobile App Developer",
    period: "September 2026 – January 2027",
    problem:
      "Stunting has many causes, and CekGizi doesn't claim to solve it. It focuses on two things software can genuinely help with: parents often can't tell whether their child's meals are varied enough, especially in animal protein, and growth checks only happen at Posyandu visits, with results that are hard to interpret.",
    motivation:
      "Parents deserve answers that are clear and calm, not frightening. The app avoids the language of diagnosis, uses gentle wording, and points to Posyandu or a health professional whenever a result needs a second look.",
    solution:
      "One clear daily view: which food groups are covered, and how growth compares with official standards in calm, plain language. AI is used only to recognize what's on the plate. The food-group score follows fixed, explainable rules, and growth status is calculated locally from the official standard, so nothing clinical is left to a language model.",
    features: [
      "Child growth chart with SD bands",
      "Weight and height records with automatic z-scores",
      "Food photo analysis, editable before saving",
      '"Today\'s plate": a daily food-group ring with an animal-protein check',
      "Manual meal logging",
      "Curated recipes by age band",
      "AI nutrition assistant with safety limits",
      "Daily tips for missing food groups",
      "Monthly measurement and daily meal reminders",
      "Data export and delete",
    ],
    plannedFeatures: [
      "Caregiver mode for managing many children at once",
      "Offline queue for saving data",
      "PDF export for Posyandu",
      "Server push notifications",
      "iOS build",
      "Regional languages",
    ],
    contributions: [
      "Defined the product: PRD, UI guidelines, and the domain rules.",
      "Built the Flutter app with Clean Architecture and Riverpod.",
      "Implemented growth calculations (z-scores, categories, measurement corrections) as pure, fully unit-tested Dart.",
      "Designed the Supabase schema, row-level security, and per-user AI quotas.",
      "Wrote Edge Functions that proxy Gemini for meal analysis and nutrition Q&A.",
      "Designed the privacy model: consent, data export, and delete.",
      "Handled testing and documentation.",
    ],
    stack: [
      "Flutter",
      "Riverpod",
      "Supabase (Postgres, Auth, Edge Functions)",
      "SQL",
      "Gemini API",
    ],
    architecture:
      "A Flutter app on Clean Architecture with Riverpod. All growth and nutrition rules live in a pure Dart domain layer shared by every screen and covered by unit tests. Supabase provides Postgres with row-level security and an anonymous per-install session, so there are no accounts to create. Gemini is never called from the app: Edge Functions validate each request, enforce daily quotas, run safety checks, and force structured output.",
    challenges: [
      {
        challenge: "AI integration security",
        solution:
          "Moved Gemini calls to Supabase Edge Functions so the API key never lives inside the app.",
      },
      {
        challenge: "Nutrition data accuracy",
        solution:
          "Extracted the Permenkes 2/2020 SD tables programmatically from the official PDF, with validation and anchor tests.",
      },
      {
        challenge: "Growth classification",
        solution:
          "Implemented z-scores and categories with out-of-range handling, so an implausible measurement asks to be re-checked instead of getting a misleading label.",
      },
      {
        challenge: "AI safety",
        solution:
          "Added a server-side check for red-flag symptoms before the AI is even called, plus daily per-user quotas and strict topic limits, so the assistant stays educational.",
      },
      {
        challenge: "Privacy by design",
        solution:
          "Food photos are discarded after analysis with EXIF data stripped, and a child's profile photo never leaves the device.",
      },
      {
        challenge: "Honest content",
        solution:
          "Marked curated nutrition content as not yet reviewed by a nutrition professional, so the app stays honest about its sources.",
      },
    ],
    developmentProcess: [
      "The app was built in small, reviewed batches from a detailed PRD: design system and backend security tests first, then the growth domain, then the scanner and chat. Each batch had to pass analysis and tests before the next began, and all nutrition data came from files I supplied, never from AI-generated guesses.",
    ],
    results: [
      "AI meal scanning and nutrition chat work end to end on a physical device.",
      "Growth chart and z-scores checked against the official Permenkes tables.",
      "Reference tables and recipes work offline.",
    ],
    cover: {
      src: "/images/projects/cek-gizi/cover.jpg",
      alt: "CekGizi app shown on three phone screens: the home dashboard with a child profile and daily plate progress, meal logging with food photo capture, and the AI nutrition assistant chat",
      width: 2000,
      height: 1125,
    },
    links: {
      repository: "https://github.com/andrest1101/cek-gizi",
    },
  },
  {
    slug: "literasi-ai",
    title: "LiterasiAI",
    summary:
      "A Flutter app that helps people check information before sharing it. Verify text, screenshots, and URLs, read a clear verdict, and build digital literacy along the way.",
    overview:
      "LiterasiAI verifies information in the form of text, screenshots, and URLs. Every check returns one of four verdicts (Hoax, Needs Checking, Valid, or Can't Be Determined) with a confidence level, a short explanation, and a suggested next step. A chat assistant, trending hoax examples, mini-courses, and a literacy score help users learn to spot misinformation themselves.",
    status: {
      label: "Completed",
      stage: "completed",
    },
    categories: ["AI", "Education", "Mobile"],
    featured: true,
    role: "Mobile App Developer",
    period: "August 2026 – November 2026",
    problem:
      "Misinformation spreads fast, often through chat groups, and most people have no quick, trustworthy way to check a claim before forwarding it.",
    motivation:
      "Most of us forward first and wonder later. I wanted checking to be fast enough to happen before sharing, and honest enough to say \"I can't tell\" when the evidence isn't clear.",
    solution:
      "Combine AI-assisted verification with plain-language explanations and short lessons, so a claim can be checked in seconds. Results can be shared as an image straight back into the chat where the claim came from, and users gradually learn to spot hoaxes on their own.",
    features: [
      "Quick Check for text, screenshot, and URL claims (reads a link's title and description)",
      "Four-level verdict with confidence, explanation, and next step",
      "Shareable result card for WhatsApp",
      'AI chat assistant for digital literacy questions, with a "Verify this" shortcut',
      "History saved per user, with filters and swipe-to-delete",
      "Trending hoax examples, curated and available offline",
      "Three mini-courses with quizzes and badges",
      "Literacy score with four levels: Beginner, Alert, Critical, Expert",
      "Offline demo mode and bring-your-own-key option",
    ],
    contributions: [
      "Defined the product: PRD, AGENTS.md, and UI/UX guidelines.",
      "Built the Flutter app on Clean Architecture, including UI/UX, Riverpod state management, and routing.",
      "Integrated the Gemini API for text, image, and URL analysis.",
      "Set up Firebase Auth and Firestore for history.",
      "Wrote the domain logic for verdicts, confidence handling, and learning content.",
      "Handled testing and documentation.",
    ],
    stack: ["Flutter", "Riverpod", "Firebase (Auth, Firestore)", "Gemini API (including Vision)"],
    architecture:
      "Feature-based Clean Architecture (data, domain, presentation) with Riverpod for state. A Gemini datasource returns structured JSON that is mapped to a verification result. Firestore stores each user's history by user ID, and the share card is rendered from a widget into an image.",
    challenges: [
      {
        challenge: "AI accuracy",
        solution: "Added structured output and fallback verdicts for unclear cases.",
      },
      {
        challenge: "Offline mode",
        solution: "Built a demo mode so the app stays usable without an API key.",
      },
      {
        challenge: "Image and link handling",
        solution:
          "Used Gemini Vision to read claims from screenshots, and fetched page metadata to judge links.",
      },
      {
        challenge: "Error handling",
        solution: "Turned API errors into messages users can understand.",
      },
      {
        challenge: "Responsible framing",
        solution:
          "Presented the app as an AI literacy assistant with clear disclaimers, not as an absolute hoax detector.",
      },
    ],
    developmentProcess: [
      "I wrote the PRD and AGENTS.md first and built in phases: foundation and design system, then Quick Check in text, image, and URL modes, then history, chat, and the home screen, and finally mini-courses and onboarding. I deliberately left out community verification, a leaderboard, and on-device retrieval to keep the scope honest for a solo build.",
    ],
    results: [
      "A working app that verifies text, images, and URLs.",
      "The chat assistant and learning modules work as intended.",
      "Tested on a physical device.",
    ],
    cover: {
      src: "/images/projects/literasi-ai/cover.jpg",
      alt: "LiterasiAI app shown on three phone screens: claim checker home, a hoax verification result, and the AI literacy chat assistant",
      width: 2000,
      height: 1125,
    },
    links: {
      repository: "https://github.com/andrest1101/literasi-ai",
    },
  },
  {
    slug: "dompetku",
    title: "Dompetku",
    summary:
      "A personal finance app for students and kos residents. Record spending in seconds, get warned before you overspend, and keep savings goals in sight.",
    overview:
      "Dompetku is a Flutter personal finance app for university students and boarding-house (kos) residents. Opening the app shows what's left of the budget and the current balance, adding a transaction takes seconds, a warning appears as spending reaches 80% of the monthly limit, savings goals are tracked with fund allocation, and the history stays searchable and filterable. A dedicated UI/UX refactor later turned it into a calm, consistent design system with a purpose-built dark theme.",
    status: {
      label: "Completed",
      stage: "completed",
    },
    categories: ["Finance", "Mobile"],
    featured: false,
    role: "Mobile App Developer",
    period: "August 2026 – November 2026",
    problem:
      'Small daily expenses leak away unnoticed, what Indonesians call "bocor halus". Students often realize where their money went only after the budget is gone.',
    motivation:
      "I wanted the whole loop to feel as quick as sending a chat message: open the app, see what's left, add a transaction, and watch the dashboard update.",
    solution:
      "Make recording as quick as sending a chat message, warn before a budget is overspent, and keep savings goals visible so every rupiah has a purpose.",
    features: [
      "Income and expense recording",
      "Monthly budget with an alert at 80% usage",
      "Budget insight: active cycle and average daily spending",
      "Spending breakdown by category",
      "Savings goals with fund allocation, Active and Completed tabs, sorting, and archive",
      "History grouped by date, with search, filters, edit, and swipe-to-delete",
      "CSV export",
      "Light and dark themes",
      "Privacy mode",
      "Onboarding and avatar selection",
    ],
    plannedFeatures: ["Undo after deleting a transaction"],
    contributions: [
      "Defined the product and designed the UI/UX.",
      "Built the app in Flutter with Riverpod on Clean Architecture.",
      "Integrated Firebase Auth and Firestore.",
      "Wrote the domain logic for budget and savings calculations.",
      "Led a UI/UX refactor: design tokens, shared components, accessibility, and a dark theme, without touching the domain or data layers.",
      "Handled testing and documentation.",
    ],
    stack: ["Flutter", "Riverpod", "Firebase Auth", "Firestore", "SharedPreferences"],
    architecture:
      "Clean Architecture with Riverpod: use cases in the domain layer, repository implementations in the data layer, and notifiers in presentation, so widgets only read state and call notifiers. Transactions and savings goals live in Firestore, while settings such as dark mode and the monthly budget live in SharedPreferences. Colors, type, and spacing come from a single theme layer.",
    challenges: [
      {
        challenge: "Fast input",
        solution: "Designed a quick-add flow to cut the friction of logging a transaction.",
      },
      {
        challenge: "Data consistency",
        solution: "Used transactions for savings allocation so balances always stay consistent.",
      },
      {
        challenge: "Design system and dark mode",
        solution:
          "Replaced hard-coded colors and gradients with a tokenized theme, so light and dark themes are designed separately and stay consistent.",
      },
      {
        challenge: "Accessibility",
        solution:
          "Made touch targets at least 48dp, tested layouts at 360dp width with larger text, and gave every amount a screen-reader label.",
      },
      {
        challenge: "Safe refactoring",
        solution:
          "Redesigned every screen in small, reviewed batches while keeping the existing domain and data layers untouched.",
      },
    ],
    developmentProcess: [
      "The first four phases delivered the core features: dashboard, budget alerts, savings goals, history, and settings. Phase five was a dedicated UI/UX refactor, driven by a written audit of what was wrong (nested cards, gradients, truncated labels, and a floating navigation bar that hid content) and a design-token system, applied one screen at a time.",
    ],
    results: ["A working app with 69 automated tests passing."],
    cover: {
      src: "/images/projects/dompetku/cover.jpg",
      alt: "Dompetku app shown on three phone screens: budget onboarding, home dashboard, and transaction history",
      width: 2000,
      height: 1125,
    },
    links: {
      repository: "https://github.com/andrest1101/dompetku-app",
    },
  },
  {
    slug: "sign-language-learning",
    title: "Sign Language Learning Website",
    summary:
      "A website project intended to support learning sign language and improve communication accessibility.",
    overview:
      "A website project intended to support learning sign language and improve communication accessibility.",
    status: {
      label: "In development",
      stage: "in-development",
    },
    categories: ["Web", "Education", "Accessibility"],
    featured: false,
    problem:
      "Communication barriers can make interactions more difficult between people who use sign language and people who are unfamiliar with it.",
    stack: [],
    links: {},
  },
];
