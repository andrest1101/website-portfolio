import type { Project } from "@/types/content";

/**
 * Project content sourced from CONTENT.md.
 *
 * Only owner-confirmed fields are populated. Fields still marked `[NEEDS INPUT]`
 * in CONTENT.md stay undefined and are omitted from the related views.
 */
export const projects: Project[] = [
  {
    slug: "cek-gizi",
    title: "CekGizi",
    summary:
      "A child nutrition education and monitoring application designed to help parents better understand their children's nutritional development and food choices.",
    overview:
      "CekGizi is a child nutrition education and monitoring application designed to help parents better understand their children's nutritional development and food choices. The application focuses on making nutrition-related information easier to understand through accessible digital experiences.",
    status: {
      label: "In development / refinement",
      stage: "in-development",
    },
    categories: ["Mobile", "AI", "Health", "Education"],
    featured: true,
    role: "Mobile App Developer",
    period: "September 2026 – January 2027",
    problem:
      "Parents may find it difficult to consistently understand children's nutritional development and evaluate the nutritional quality of everyday meals.",
    solution:
      "Provide an educational and monitoring experience that combines child growth records, food-related information, and AI-assisted meal analysis.",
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
    slug: "sigap-netra",
    title: "Sigap Netra",
    summary:
      "An assistive technology project designed to support visually impaired users through smart glasses and a companion mobile application.",
    overview:
      "Sigap Netra is an assistive technology project designed to support visually impaired users through smart glasses and a companion mobile application. The project combines software, embedded technology, and AI-related capabilities to provide an accessible user experience.",
    status: {
      label: "Developed / UI refinement",
      stage: "in-development",
    },
    categories: ["Assistive Technology", "AI", "IoT"],
    featured: true,
    role: "IoT Developer & Mobile App Developer",
    period: "September 2026 – February 2027",
    problem:
      "Visually impaired people can encounter challenges when identifying and understanding objects and information in their surroundings.",
    solution:
      "Develop a smart-glasses system supported by a companion application that provides device interaction and relevant information to the user.",
    features: [
      "Companion mobile application",
      "Smart-glasses device connection",
      "Device status and configuration",
      "Object recognition",
      "Description or validation of detected objects",
      "Detection history",
    ],
    contributions: [
      "Mobile application development (Flutter).",
      "Device-to-app communication and data flow.",
      "Backend/database implementation for detection history.",
      "AI integration on the device side.",
      "UI/UX for the companion app.",
      "Testing and documentation.",
    ],
    stack: ["Flutter", "Embedded hardware", "AI / computer vision", "Communication technology"],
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
      alt: "Sigap Netra companion app shown on three phone screens: home dashboard, detection history, and device status controls",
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
    slug: "literasi-ai",
    title: "LiterasiAI",
    summary:
      "An application concept focused on improving AI literacy and helping users evaluate potentially misleading or false information.",
    overview:
      "LiterasiAI is an application concept focused on improving AI literacy and helping users evaluate potentially misleading or false information.",
    status: {
      label: "Completed / portfolio-ready",
      stage: "completed",
    },
    categories: ["AI", "Education", "Mobile"],
    featured: true,
    role: "Mobile App Developer",
    period: "August 2026 – November 2026",
    problem:
      "People encounter large amounts of online information and may struggle to evaluate the reliability of claims.",
    solution:
      "Provide an accessible digital experience that helps users examine information and understand potential misinformation.",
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
    stack: ["Flutter", "Firebase / Firestore", "AI integration"],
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
      "A personal finance application that helps students and young adults track spending, budgets, and savings goals.",
    overview:
      "Dompetku is a personal finance application project built around fast money tracking, budget alerts, savings targets, and clear summaries.",
    status: {
      label: "Completed / portfolio-ready",
      stage: "completed",
    },
    categories: ["Finance", "Mobile"],
    featured: false,
    role: "Mobile App Developer",
    period: "August 2026 – November 2026",
    problem:
      "Students and young adults often lose track of small, frequent expenses and struggle to understand where their money goes.",
    solution:
      "Provide a fast, simple money-tracking experience with budget alerts, savings targets, and clear summaries.",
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
