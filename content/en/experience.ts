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
    title: "SIGAP-NETRA: Smart Glasses Companion Software",
    organization: "Politeknik Negeri Batam",
    role: "Programming Division, Mobile & IoT Developer",
    period: "September 2026 – February 2027",
    type: "collaborative-project",
    description:
      "A team project to build smart glasses that read money and text aloud for visually impaired users. As part of the programming division, I rebuilt the companion app in Flutter, designed the cloud layer on Firebase, and wrote the device-side telemetry client, so the glasses can be monitored and validated from any network.",
    contributions: [
      "Rebuilt the companion app in Flutter from an earlier Kotlin version.",
      "Designed the Firestore data model and security rules.",
      "Wrote the MaixCAM telemetry client in Python and a PC device simulator.",
      "Built validation, history, statistics, and QR-based Wi-Fi setup.",
      "Tested across networks and documented the architecture.",
    ],
    technologies: ["Flutter", "Firebase", "Python", "MaixCAM"],
  },
  {
    title: "Self-Initiated Software Projects",
    role: "Developer & Product Designer",
    period: "2026",
    type: "other",
    description:
      "I design and build my own apps from idea to working product: CekGizi, LiterasiAI, Dompetku, and a sign language learning website. Each one starts with a written PRD, then moves through design, development, and testing, covering mobile development, AI integration, UI/UX design, and backend setup.",
    technologies: ["Flutter", "Riverpod", "Supabase", "Firebase", "Gemini API", "Figma"],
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
