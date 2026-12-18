import type { Project } from "@/types/content";

/**
 * Project content sourced from CONTENT.md.
 *
 * Only fields present in CONTENT.md are populated. Missing details (role,
 * period, contributions, links, screenshots, results) stay undefined until the
 * owner verifies them. `plannedFeatures` are explicitly unverified features.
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
    problem:
      "Parents may find it difficult to consistently understand children's nutritional development and evaluate the nutritional quality of everyday meals.",
    solution:
      "Provide an educational and monitoring experience that combines child growth records, food-related information, and AI-assisted meal analysis.",
    plannedFeatures: [
      "Child growth monitoring",
      "Weight and height records",
      "Food photo analysis",
      "Nutrition-related educational content",
      "Recipe information",
      "AI-powered nutrition assistant",
      "Meal-related recommendations",
    ],
    stack: ["Flutter", "Supabase", "SQL", "Supabase Edge Functions", "AI integration"],
    links: {},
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
    problem:
      "Visually impaired people can encounter challenges when identifying and understanding objects and information in their surroundings.",
    solution:
      "Develop a smart-glasses system supported by a companion application that provides device interaction and relevant information to the user.",
    plannedFeatures: [
      "Companion mobile application",
      "Smart-glasses device connection",
      "Device status and configuration",
      "Object recognition",
      "Description or validation of detected objects",
      "Detection history",
    ],
    stack: ["Flutter", "Embedded hardware", "AI / computer vision", "Communication technology"],
    links: {},
  },
  {
    slug: "literasi-ai",
    title: "LiterasiAI",
    summary:
      "An application concept focused on improving AI literacy and helping users evaluate potentially misleading or false information.",
    overview:
      "LiterasiAI is an application concept focused on improving AI literacy and helping users evaluate potentially misleading or false information.",
    categories: ["AI", "Education", "Mobile"],
    featured: true,
    problem:
      "People encounter large amounts of online information and may struggle to evaluate the reliability of claims.",
    solution:
      "Provide an accessible digital experience that helps users examine information and understand potential misinformation.",
    stack: ["Flutter", "Firebase / Firestore", "AI integration"],
    links: {},
  },
  {
    slug: "dompetku",
    title: "Dompetku",
    summary: "A personal finance application project.",
    overview: "Dompetku is a personal finance application project.",
    categories: ["Finance", "Mobile"],
    featured: false,
    stack: [],
    links: {},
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
