export type NavItem = {
  /** Section id used for scroll-spy on the homepage ("top" for the hero). */
  id: string;
  href: string;
  /** Only show this link when verified certificates exist. */
  requiresCertificates?: boolean;
  /** Links to a standalone page instead of a homepage section. */
  page?: boolean;
};

export const homeNavItem: NavItem = {
  id: "top",
  href: "/#top",
};

export const sectionNavItems: readonly NavItem[] = [
  { id: "about", href: "/#about" },
  { id: "projects", href: "/#projects" },
  { id: "art", href: "/art", page: true },
  { id: "experience", href: "/#experience" },
  { id: "certificates", href: "/#certificates", requiresCertificates: true },
  { id: "contact", href: "/#contact" },
];

/** Message key for a nav item's label; the hero link is "home". */
export function navLabelKey(id: string): string {
  return id === "top" ? "home" : id;
}
