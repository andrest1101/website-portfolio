export type NavItem = {
  /** Section id used for scroll-spy on the homepage ("top" for the hero). */
  id: string;
  href: string;
  /** Only show this link when verified certificates exist. */
  requiresCertificates?: boolean;
  /** Related standalone page that keeps this link active while open. */
  pageHref?: string;
};

export const homeNavItem: NavItem = {
  id: "top",
  href: "/#top",
};

export const sectionNavItems: readonly NavItem[] = [
  { id: "about", href: "/#about" },
  { id: "projects", href: "/#projects" },
  { id: "experience", href: "/#experience" },
  { id: "certificates", href: "/#certificates", requiresCertificates: true },
  { id: "design", href: "/#design", pageHref: "/design" },
  { id: "art", href: "/#art", pageHref: "/art" },
  { id: "contact", href: "/#contact" },
];

/** Message key for a nav item's label; the hero link is "home". */
export function navLabelKey(id: string): string {
  return id === "top" ? "home" : id;
}
