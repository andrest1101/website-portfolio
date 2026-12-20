import { getLocale } from "next-intl/server";

import { toLocale } from "@/i18n/routing";
import { hasVerifiedCertificates } from "@/lib/content";
import { homeNavItem, sectionNavItems, type NavItem } from "@/lib/navigation";

import { SiteHeader } from "./site-header";

/** Server wrapper: resolves which navigation targets currently exist. */
export async function Navbar() {
  const locale = toLocale(await getLocale());
  const certificatesAvailable = hasVerifiedCertificates(locale);
  const items: NavItem[] = [
    homeNavItem,
    // The "Let's talk" CTA already targets the contact section.
    ...sectionNavItems.filter(
      (item) => item.id !== "contact" && (!item.requiresCertificates || certificatesAvailable),
    ),
  ];

  return <SiteHeader items={items} />;
}
