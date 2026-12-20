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
      "Smart glasses that read money and text aloud for visually impaired users, paired with a Flutter companion app for realtime monitoring and validation.",
    overview:
      "SIGAP-NETRA pairs MaixCAM-based smart glasses with a Flutter companion app. The glasses read money and text aloud on-device, while the app monitors the device across networks, validates each reading, keeps history, and provisions Wi-Fi through a QR code.",
    status: {
      label: "Developed / UI refinement",
      stage: "in-development",
    },
    categories: ["Assistive Technology", "AI", "IoT"],
    featured: true,
    role: "IoT Developer & Mobile App Developer",
    period: "September 2026 – February 2027",
    problem:
      "Visually impaired users depend on fast, spoken readings of the money and text around them. Their companions have no easy way to check the device, verify whether a reading is correct, or keep it connected.",
    solution:
      "Build the companion app around Firebase: realtime device status, one-tap reading validation that doubles as field accuracy data, detection history, remote commands, and QR-based Wi-Fi setup, while the glasses keep working offline.",
    features: [
      "Cross-network realtime device monitoring",
      "Smart-glasses connection and status",
      "Money and text readings",
      "Reading validation (match or mismatch)",
      "Detection history with filters",
      "Wi-Fi provisioning via QR code",
      "Remote device commands",
    ],
    contributions: [
      "Mobile application development (Flutter).",
      "Device-to-app communication and data flow.",
      "Backend/database implementation for detection history.",
      "AI integration on the device side.",
      "UI/UX for the companion app.",
      "Testing and documentation.",
    ],
    stack: ["Flutter", "Firebase / Firestore", "Embedded hardware", "AI / computer vision"],
    challenges: [
      {
        challenge: "Low-latency sync",
        solution: "Designed the pipeline so detection results reach the app in under 5 seconds.",
      },
      {
        challenge: "Hardware-software integration",
        solution:
          "Coordinated embedded detection output with the Flutter app through a shared backend.",
      },
      {
        challenge: "Accessibility",
        solution: "Focused on clear, simple UI for visually impaired users and their companions.",
      },
    ],
    results: [
      "Working prototype of smart glasses and companion app.",
      "Detection results delivered to the app with low latency.",
      "Verified on physical device.",
    ],
    cover: {
      src: "/images/projects/sigap-netra/cover.jpg",
      alt: "SIGAP-NETRA companion app shown on three phone screens: home dashboard, detection history, and device status controls",
      width: 2000,
      height: 1125,
    },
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
      "A child nutrition app for parents of toddlers: meal photos become a food-group checklist, growth follows official standards, and an AI assistant answers questions safely.",
    overview:
      "CekGizi is a Flutter app for parents of children aged 6 to 59 months. It turns a meal photo into a daily food-group checklist, plots growth with z-scores from Permenkes 2/2020, offers curated recipes, and answers nutrition questions through a bounded AI assistant.",
    status: {
      label: "In development / refinement",
      stage: "in-development",
    },
    categories: ["Mobile", "AI", "Health", "Education"],
    featured: true,
    role: "Mobile App Developer",
    period: "September 2026 – January 2027",
    problem:
      "Parents often cannot tell whether their child's meals are varied enough, especially animal protein. Growth checks happen only at Posyandu visits, and the results are hard to interpret.",
    solution:
      "Give parents one clear daily view: which food groups are covered, how growth compares with official standards in calm language, and short educational answers that never replace a health professional.",
    features: [
      "Child growth monitoring",
      "Weight and height records",
      "Food photo analysis",
      "Nutrition-related educational content",
      "Recipe information",
      "AI-powered nutrition assistant",
      "Meal-related recommendations",
    ],
    stack: ["Flutter", "Supabase", "SQL", "Supabase Edge Functions", "AI integration"],
    challenges: [
      {
        challenge: "AI integration security",
        solution:
          "Moved Gemini calls to Supabase Edge Functions so the API key never lives in the app.",
      },
      {
        challenge: "Nutrition data accuracy",
        solution:
          "Extracted Permenkes 2/2020 SD tables programmatically from the official PDF, with validation and anchor tests.",
      },
      {
        challenge: "Growth classification",
        solution:
          "Implemented z-score and categories with out-of-range handling to avoid misleading labels.",
      },
      {
        challenge: "Safety warnings",
        solution:
          "Added curated food safety rules with reviewed_by: null to remain honest about content review status.",
      },
      {
        challenge: "Auth complexity",
        solution:
          "Reworked error mapping and guest-session handling to avoid data loss during failed login attempts.",
      },
    ],
    results: [
      "End-to-end AI meal scanning and nutrition chat verified on physical device.",
      "Growth chart and z-score verified against official Permenkes tables.",
      "Offline-first behavior for reference tables and recipes.",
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
      "A Flutter app that helps people check information before sharing it: verify text, screenshots, and URLs, read a clear verdict, and learn digital literacy along the way.",
    overview:
      "LiterasiAI is a Flutter app for verifying information in text, screenshot, and URL form. Each check returns a verdict with confidence, a short explanation, and a next step, while a chat assistant, curated hoax examples, and mini-courses build digital literacy.",
    status: {
      label: "Completed / portfolio-ready",
      stage: "completed",
    },
    categories: ["AI", "Education", "Mobile"],
    featured: true,
    role: "Mobile App Developer",
    period: "August 2026 – November 2026",
    problem:
      "Misinformation spreads quickly, and most people have no fast, trustworthy way to check a claim before forwarding it.",
    solution:
      "Pair AI-assisted verification with plain-language explanations and short lessons, so a claim can be checked in seconds and users learn to spot hoaxes themselves.",
    features: [
      "Quick Check for text, image, and URL claims",
      "Verdict display with confidence, explanation, and suggestion",
      "AI Chat Assistant for digital literacy questions",
      "History of checks with filters",
      "Share result card as image",
      "Curated trending hoax examples",
      "Learning modules with quizzes",
      "Literacy score and gamification",
      "Offline demo mode and BYOK option",
    ],
    contributions: [
      "Product definition: PRD, AGENTS.md, UIUX guidelines.",
      "Flutter development: UI/UX, Riverpod state management, routing.",
      "AI integration: Gemini API for text, image, and URL analysis.",
      "Firebase integration: Auth, Firestore for history.",
      "Domain logic: verdict mapping, confidence handling, educational content.",
      "Testing and documentation.",
    ],
    stack: ["Flutter", "Riverpod", "Firebase / Firestore", "AI integration"],
    challenges: [
      {
        challenge: "AI accuracy",
        solution: "Added structured output and fallback verdicts for unclear cases.",
      },
      {
        challenge: "Offline mode",
        solution: "Provided a demo mode so the app remains usable without an API key.",
      },
      {
        challenge: "Image handling",
        solution: "Used Gemini Vision for screenshot-based claims.",
      },
      {
        challenge: "Error handling",
        solution: "Mapped API errors to user-friendly messages.",
      },
    ],
    results: [
      "Working app with text, image, and URL verification.",
      "Chat assistant and learning modules functional.",
      "Verified on physical device.",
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
      "A personal finance app for students: record spending in seconds, get budget alerts, and keep savings goals visible.",
    overview:
      "Dompetku is a Flutter personal finance app for students and young adults. It makes transaction entry fast, warns before a monthly budget is overspent, tracks savings goals with fund allocation, and keeps history searchable and filterable.",
    status: {
      label: "Completed / portfolio-ready",
      stage: "completed",
    },
    categories: ["Finance", "Mobile"],
    featured: false,
    role: "Mobile App Developer",
    period: "August 2026 – November 2026",
    problem:
      "Small daily expenses leak quietly. Students often only notice where their money went after the budget is already gone.",
    solution:
      "Make recording as fast as typing a chat, warn before a budget is overspent, and keep savings targets visible so every rupiah has a purpose.",
    features: [
      "Income and expense recording",
      "Budget limit and overspending alerts",
      "Savings goals with fund allocation",
      "History with grouping, search, and filters",
      "Export to CSV",
      "Dark mode and privacy mode",
      "Onboarding and avatar selection",
      "Archived savings goals",
    ],
    contributions: [
      "Product definition and UI/UX design.",
      "Flutter development with Riverpod.",
      "Firebase Auth and Firestore integration.",
      "Domain logic for budget and savings calculations.",
      "Testing and documentation.",
    ],
    stack: ["Flutter", "Riverpod", "Firebase Auth", "Firestore"],
    challenges: [
      {
        challenge: "Fast input",
        solution: "Designed a quick-add flow to reduce friction in recording transactions.",
      },
      {
        challenge: "Data consistency",
        solution: "Used transactions for savings allocation to keep balances consistent.",
      },
    ],
    results: ["Working app with 69 automated tests passing."],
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
