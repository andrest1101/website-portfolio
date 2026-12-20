import type { SkillGroup } from "@/types/content";

/**
 * Skill groups confirmed by the owner in CONTENT.md.
 * Only skills that can be explained and demonstrated are listed.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    category: "Languages",
    items: ["Dart", "TypeScript", "JavaScript", "Python", "C (basic)", "C# (basic)"],
  },
  {
    id: "apps-frontend",
    category: "Apps & Frontend",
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
      "Gemini API (text & vision)",
      "Prompt engineering",
      "Structured AI output",
      "AI guardrails and quotas",
      "Computer vision (concepts)",
    ],
  },
  {
    id: "design-engineering",
    category: "Design & Engineering",
    items: [
      "Figma",
      "Canva",
      "SolidWorks",
      "AutoCAD",
      "LabVIEW (basic)",
      "MaixCAM (embedded Python)",
    ],
  },
  {
    id: "workflow",
    category: "Workflow",
    items: ["Git", "GitHub", "VS Code", "AI agent", "PRD and spec writing", "Linux (basic)"],
  },
];
