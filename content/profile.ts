import type { Profile } from "@/types/content";

/**
 * Verified profile information from CONTENT.md.
 *
 * Optional fields are intentionally omitted until the owner confirms them.
 * To activate the professional photo, add:
 *   photo: { src: "/images/profile/profile.webp", alt: "Portrait of Andre Robert Silitonga" },
 * To publish a professional email, add a confirmed address to `email`.
 */
export const profile: Profile = {
  fullName: "Andre Robert Silitonga",
  displayName: "Andre",
  professionalTitle: "Mechatronics Engineering Student & Software Developer",
  tagline:
    "Building thoughtful digital products through software, engineering, and continuous learning.",
  location: "Batam, Indonesia",
  institution: "Politeknik Negeri Batam",
  program: "D4 Teknik Mekatronika",
  bio: [
    "I am a Mechatronics Engineering student at Politeknik Negeri Batam with a strong interest in software development, artificial intelligence, and digital products.",
    "I enjoy exploring how technology can solve practical problems through thoughtful engineering and software implementation.",
    "My interests include mobile application development, AI-powered applications, and building useful digital experiences.",
    "I am continuously learning, experimenting, and improving my ability to turn ideas into working products.",
  ],
  currentFocus: [
    "Software development",
    "Mobile and web applications",
    "Artificial intelligence integration",
    "Digital product development",
    "Software engineering fundamentals",
  ],
  interests: [
    "Technology",
    "Software architecture",
    "AI applications",
    "Product design and UI/UX",
    "Engineering and problem-solving",
    "Continuous learning",
  ],
  cv: {
    fileName: "andre-cv.pdf",
    label: "Download CV",
  },
};
