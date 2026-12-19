import type { SocialLink } from "@/types/content";

/**
 * Hanya profil sosial dan profesional yang terverifikasi.
 * Tautan kosong tidak pernah dirender. Parameter tracking pada URL dihapus.
 */
export const socialLinks: SocialLink[] = [
  {
    platform: "github",
    label: "GitHub",
    href: "https://github.com/andrest1101",
    handle: "@andrest1101",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/andre-robert-989087369/",
    handle: "Andre Robert Silitonga",
  },
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/l.andre_evi/",
    handle: "@l.andre_evi",
  },
];
