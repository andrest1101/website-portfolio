import type { SkillGroup } from "@/types/content";

/**
 * Skill groups confirmed by the owner in CONTENT.md.
 * Only skills that can be explained and demonstrated are listed.
 */
export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: ["Dart", "C (basic, coursework)", "C# (basic, coursework)", "TypeScript / JavaScript"],
  },
  {
    category: "Mobile Development",
    items: [
      "Flutter",
      "Dart",
      "Mobile UI/UX implementation",
      "Platform integration (camera, local notifications, share sheet)",
    ],
  },
  {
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
    category: "Database and Cloud",
    items: ["PostgreSQL", "Supabase", "Firebase Firestore", "SQL migrations and schema design"],
  },
  {
    category: "AI and Machine Learning",
    items: [
      "AI API integration (vision input)",
      "Image-based AI features",
      "Computer vision concepts",
      "Prompt engineering for structured output",
    ],
  },
  {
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
    category: "Engineering Tools",
    items: ["LabVIEW", "SolidWorks", "Electronics and embedded development tools"],
  },
];
