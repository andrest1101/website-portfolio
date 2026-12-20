import type { SkillGroup } from "@/types/content";

/**
 * Grup skill yang dikonfirmasi owner di CONTENT.md, dalam bahasa Indonesia.
 * Hanya skill yang bisa dijelaskan dan didemonstrasikan yang dicantumkan.
 * Nama teknologi tetap ditulis apa adanya.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    category: "Bahasa Pemrograman",
    items: ["Dart", "TypeScript", "JavaScript", "Python", "C (dasar)", "C# (dasar)"],
  },
  {
    id: "apps-frontend",
    category: "Aplikasi & Frontend",
    items: ["Flutter", "React", "Next.js", "Tailwind CSS", "HTML & CSS"],
  },
  {
    id: "backend-data",
    category: "Backend & Data",
    items: [
      "Supabase (PostgreSQL, Row Level Security, Edge Functions)",
      "Firebase (Auth, Firestore, security rules)",
      "REST API",
      "SQL",
    ],
  },
  {
    id: "ai-vision",
    category: "AI & Computer Vision",
    items: [
      "Gemini API (teks & vision)",
      "Prompt engineering",
      "Output AI terstruktur",
      "Pagar pengaman dan kuota AI",
      "Computer vision (konsep)",
    ],
  },
  {
    id: "design-engineering",
    category: "Desain & Rekayasa",
    items: [
      "Figma",
      "Canva",
      "SolidWorks",
      "AutoCAD",
      "LabVIEW (dasar)",
      "MaixCAM (embedded Python)",
    ],
  },
  {
    id: "workflow",
    category: "Alur Kerja",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "AI agent",
      "Penulisan PRD dan spesifikasi",
      "Linux (dasar)",
    ],
  },
];
