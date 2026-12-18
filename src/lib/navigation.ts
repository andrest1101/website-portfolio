export type NavItem = {
  /** Section id used for scroll-spy on the homepage ("top" for the hero). */
  id: string;
  label: string;
  href: string;
  /** Only show this link when verified certificates exist. */
  requiresCertificates?: boolean;
};

export const homeNavItem: NavItem = {
  id: "top",
  label: "Home",
  href: "/#top",
};

export const sectionNavItems: readonly NavItem[] = [
  { id: "about", label: "About", href: "/#about" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  {
    id: "certificates",
    label: "Certificates",
    href: "/#certificates",
    requiresCertificates: true,
  },
  { id: "contact", label: "Contact", href: "/#contact" },
];
