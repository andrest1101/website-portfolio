import type { Certificate } from "@/types/content";

/**
 * Verified certificates from CONTENT.md. Every entry is linked to its public
 * credential page. Issuers are grouped at render time, so keep each issuer's
 * entries in the order they should appear.
 */
export const certificates: Certificate[] = [
  {
    id: "dicoding-belajar-dasar-data-science",
    title: "Belajar Dasar Data Science",
    issuer: "Dicoding Indonesia",
    issueDate: "2026-04-27",
    credentialUrl: "https://www.dicoding.com/certificates/JLX1V9DG5Z72",
    credentialId: "JLX1V9DG5Z72",
    category: "Data Science",
    image: {
      src: "/images/certificates/dicoding-belajar-dasar-data-science.png",
      alt: "Dicoding certificate for Belajar Dasar Data Science awarded to Andre Robert Silitonga on 27 April 2026",
      width: 1401,
      height: 990,
    },
  },
  {
    id: "dicoding-prompt-engineering-untuk-software-developer",
    title: "Prompt Engineering untuk Software Developer",
    issuer: "Dicoding Indonesia",
    issueDate: "2026-04-27",
    credentialUrl: "https://www.dicoding.com/certificates/MEPJOQK8WZ3V",
    credentialId: "MEPJOQK8WZ3V",
    category: "AI / Prompt Engineering",
    image: {
      src: "/images/certificates/dicoding-prompt-engineering-untuk-software-developer.png",
      alt: "Dicoding certificate for Prompt Engineering untuk Software Developer awarded to Andre Robert Silitonga on 27 April 2026",
      width: 1400,
      height: 990,
    },
  },
  {
    id: "dicoding-introduction-to-financial-literacy",
    title: "Introduction to Financial Literacy",
    issuer: "Dicoding Indonesia",
    issueDate: "2026-03-16",
    credentialUrl: "https://www.dicoding.com/certificates/NVP7NOLKOZR0",
    credentialId: "NVP7NOLKOZR0",
    category: "Finance / Financial Literacy",
    image: {
      src: "/images/certificates/dicoding-introduction-to-financial-literacy.png",
      alt: "Dicoding certificate for Introduction to Financial Literacy awarded to Andre Robert Silitonga on 16 March 2026",
      width: 1397,
      height: 988,
    },
  },
  {
    id: "dicoding-belajar-dasar-ai",
    title: "Belajar Dasar AI",
    issuer: "Dicoding Indonesia",
    issueDate: "2026-02-28",
    credentialUrl: "https://www.dicoding.com/certificates/0LZ0Y1L8NX65",
    credentialId: "0LZ0Y1L8NX65",
    category: "Artificial Intelligence",
    image: {
      src: "/images/certificates/dicoding-belajar-dasar-ai.png",
      alt: "Dicoding certificate for Belajar Dasar AI awarded to Andre Robert Silitonga on 28 February 2026",
      width: 1401,
      height: 988,
    },
  },
  {
    id: "udemy-python-from-zero-to-hero",
    title: "Python: From Zero to Hero - Code Your Way to the Top",
    issuer: "Udemy",
    issueDate: "2024-06-21",
    credentialUrl: "https://ude.my/UC-1a06e5e7-9415-4a97-b8a3-f7da08d2058e",
    credentialId: "UC-1a06e5e7-9415-4a97-b8a3-f7da08d2058e",
    category: "Python / Programming",
    image: {
      src: "/images/certificates/udemy-python-from-zero-to-hero.png",
      alt: "Udemy certificate for Python: From Zero to Hero - Code Your Way to the Top awarded to Andre Silitonga on 21 June 2024",
      width: 2492,
      height: 1854,
    },
  },
  {
    id: "dicoding-belajar-dasar-pemrograman-web",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding Indonesia",
    issueDate: "2021-07-29",
    credentialUrl: "https://www.dicoding.com/certificates/6RPN8W1V4Z2M",
    credentialId: "6RPN8W1V4Z2M",
    category: "Web Development",
    image: {
      src: "/images/certificates/dicoding-belajar-dasar-pemrograman-web.png",
      alt: "Dicoding certificate for Belajar Dasar Pemrograman Web awarded to Andre Robert Silitonga on 29 July 2021",
      width: 1316,
      height: 927,
    },
  },
];
