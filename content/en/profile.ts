import type { Profile } from "@/types/content";

/**
 * Verified profile information from CONTENT.md.
 *
 * Only owner-confirmed details are published. The CV download stays hidden
 * until the PDF exists in public/cv/.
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
  availability: "Open to internship, freelance, and full-time opportunities",
  email: "andresilitonga1101@gmail.com",
  photo: {
    src: "/images/profile/andre-portrait.webp",
    alt: "Portrait of Andre Robert Silitonga wearing a black suit and striped tie",
    width: 1400,
    height: 1869,
  },
  photoOverlay: {
    src: "/images/profile/andre-dragon.webp",
    alt: "",
    width: 1400,
    height: 1869,
  },
  photoAbout: {
    src: "/images/profile/andre-about-side.jpg",
    alt: "Andre Robert Silitonga in a white shirt looking to the side on a beach",
    width: 1920,
    height: 1532,
  },
  bio: [
    "I am a Mechatronics Engineering student at Politeknik Negeri Batam with a strong interest in software development, artificial intelligence, and digital products.",
    "My projects so far include a child nutrition app, a misinformation checker, a finance tracker for students, and companion software for smart glasses for visually impaired users.",
    "My interests include mobile application development, AI-powered applications, and building useful digital experiences.",
    "I am continuously learning, experimenting, and improving my ability to turn ideas into working products.",
  ],
  extendedBio: [
    "I am a Mechatronics Engineering student at Politeknik Negeri Batam with a strong interest in software development, AI, and digital products. I enjoy exploring how technology can solve practical problems, from mobile apps and AI integration to assistive technology that combines hardware and software.",
    "Over the past year, I have been building personal projects to turn ideas into working applications. I learned that building a useful product is not only about code, but also about understanding the problem, designing the experience, and being honest about limitations.",
    "I am still at the beginning of my journey, but I am committed to continuous learning and improving the tools I build. My long-term goal is to develop technology that is practical, accessible, and thoughtfully engineered: tools that genuinely help people.",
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
  personalFacts: [
    "Based in Batam, Indonesia.",
    "Studying D4 Teknik Mekatronika at Politeknik Negeri Batam.",
    "Interested in software development, AI, and digital products.",
    "Learns best by building real projects, and writes a PRD before coding.",
    "Currently exploring mobile apps, web development, and AI integration.",
  ],
  cv: {
    fileName: "andre-cv.pdf",
    label: "Download CV",
  },
};
