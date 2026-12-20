import type { Experience } from "@/types/content";

/**
 * Confirmed experience entries from CONTENT.md.
 *
 * PKM-KC is a collaborative student project, not an individual claim.
 * Unconfirmed fields (such as organization names not supplied by the owner)
 * stay omitted.
 */
export const experience: Experience[] = [
  {
    title: "PKM-KC — Smart Glasses for Visually Impaired Users",
    organization: "Politeknik Negeri Batam",
    role: "Team Lead & Developer",
    period: "October 2026 – October 2027",
    type: "collaborative-project",
    description:
      "A collaborative project developing smart glasses designed for visually impaired users. The device uses a thin, wearable form factor and is intended to detect objects and text in front of the user, then relay the results to a companion application. The project combines embedded hardware, computer vision, and a mobile application to support daily navigation and reading tasks.",
    contributions: [
      "Led the team as project lead, coordinating planning, task division, and delivery.",
      "Developed the companion mobile application and the software integration.",
      "Contributed to the device-to-app communication and detection result pipeline.",
      "Supported testing and documentation.",
    ],
  },
  {
    title: "Self-Initiated Software Projects",
    role: "Developer & Product Designer",
    period: "2026",
    type: "other",
    description:
      "Designed and built multiple personal applications (CekGizi, LiterasiAI, Dompetku, SIGAP-NETRA companion app, Sign Language Learning website) covering mobile development, AI integration, UI/UX design, and backend setup.",
    technologies: ["Flutter", "Supabase", "Firebase", "Gemini API", "Figma"],
  },
  {
    title: "UI/UX Design",
    role: "UI/UX Designer",
    type: "other",
    description:
      "Designed wireframes, user flows, and high-fidelity mockups for mobile and web applications.",
    technologies: ["Figma"],
  },
  {
    title: "Graphic Design",
    role: "Graphic Designer",
    type: "other",
    description: "Created posters and visual materials for academic and personal projects.",
    technologies: ["Canva"],
  },
  {
    title: "Engineering Design",
    role: "Mechanical Designer",
    type: "other",
    description:
      "Produced 3D models and technical drawings for mechatronics coursework and projects.",
    technologies: ["SolidWorks", "AutoCAD"],
  },
  {
    title: "Programming & Software Development",
    role: "Developer",
    type: "other",
    description:
      "Built mobile and web applications using Flutter, Dart, TypeScript, React/Next.js, Supabase, and Firebase. Integrated AI APIs and implemented domain logic with automated testing.",
    technologies: [
      "Flutter",
      "Dart",
      "TypeScript",
      "Python",
      "Supabase",
      "Firebase",
      "Git",
      "GitHub",
      "VS Code",
      "OpenCode",
    ],
  },
];
