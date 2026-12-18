import { hasVerifiedCertificates } from "@/lib/content";
import { homeNavItem, sectionNavItems, type NavItem } from "@/lib/navigation";

import { SiteHeader } from "./site-header";

/** Server wrapper: resolves which navigation targets currently exist. */
export function Navbar() {
  const certificatesAvailable = hasVerifiedCertificates();
  const items: NavItem[] = [
    homeNavItem,
    ...sectionNavItems.filter((item) => !item.requiresCertificates || certificatesAvailable),
  ];

  return <SiteHeader items={items} />;
}
