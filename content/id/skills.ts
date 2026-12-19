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
    items: ["Dart", "C (dasar, perkuliahan)", "C# (dasar, perkuliahan)", "TypeScript / JavaScript"],
  },
  {
    id: "mobile",
    category: "Pengembangan Mobile",
    items: [
      "Flutter",
      "Dart",
      "Implementasi UI/UX mobile",
      "Integrasi platform (kamera, notifikasi lokal, share sheet)",
    ],
  },
  {
    id: "frontend",
    category: "Pengembangan Frontend",
    items: [
      "React",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Layout responsif dan dasar aksesibilitas",
    ],
  },
  {
    id: "backend",
    category: "Pengembangan Backend",
    items: [
      "Supabase",
      "Firebase",
      "Supabase Edge Functions",
      "Integrasi REST API",
      "Integrasi AI API melalui proxy server (Edge Functions)",
    ],
  },
  {
    id: "database",
    category: "Database dan Cloud",
    items: ["PostgreSQL", "Supabase", "Firebase Firestore", "Migrasi SQL dan desain skema"],
  },
  {
    id: "ai",
    category: "AI dan Machine Learning",
    items: [
      "Integrasi AI API (input vision)",
      "Fitur AI berbasis gambar",
      "Konsep computer vision",
      "Prompt engineering untuk output terstruktur",
    ],
  },
  {
    id: "tools",
    category: "Tools dan Alur Kerja",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "OpenCode (pengembangan berbantuan AI)",
      "Figma",
      "Linux (penggunaan dasar)",
      "LabVIEW (dasar, perkuliahan)",
      "SolidWorks",
      "AutoCAD",
      "Canva",
    ],
  },
  {
    id: "engineering",
    category: "Tools Teknik",
    items: ["LabVIEW", "SolidWorks", "Tools elektronika dan pengembangan embedded"],
  },
];
