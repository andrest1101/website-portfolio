import type { SkillGroup } from "@/types/content";

/**
 * Skill groups confirmed by the owner in CONTENT.md.
 * Only skills that can be explained and demonstrated are listed.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    category: "Programming Languages",
    items: ["Dart", "C (basic, coursework)", "C# (basic, coursework)", "TypeScript / JavaScript"],
  },
  {
    id: "mobile",
    category: "Mobile Development",
    items: [
      "Flutter",
      "Dart",
      "Mobile UI/UX implementation",
      "Platform integration (camera, local notifications, share sheet)",
    ],
  },
  {
    id: "frontend",
    category: "Frontend Development",
    items: [
      "React",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Responsive layout and accessibility basics",
    ],
  },
  {
    id: "backend",
    category: "Backend Development",
    items: [
      "Supabase",
      "Firebase",
      "Supabase Edge Functions",
      "REST API integration",
      "AI API integration via server-side proxy (Edge Functions)",
    ],
  },
  {
    id: "database",
    category: "Database and Cloud",
    items: ["PostgreSQL", "Supabase", "Firebase Firestore", "SQL migrations and schema design"],
  },
  {
    id: "ai",
    category: "AI and Machine Learning",
    items: [
      "AI API integration (vision input)",
      "Image-based AI features",
      "Computer vision concepts",
      "Prompt engineering for structured output",
    ],
  },
  {
    id: "tools",
    category: "Tools and Workflow",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "OpenCode (AI-assisted development)",
      "Figma",
      "Linux (basic usage)",
      "LabVIEW (basic, coursework)",
      "SolidWorks",
      "AutoCAD",
      "Canva",
    ],
  },
  {
    id: "engineering",
    category: "Engineering Tools",
    items: ["LabVIEW", "SolidWorks", "Electronics and embedded development tools"],
  },
];
