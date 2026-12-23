"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import { SmoothHashLink } from "@/components/ui/smooth-hash-link";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { lazy, Suspense, useMemo, useRef, useState } from "react";

import { Brand } from "@/components/layout/brand";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";
import { navLabelKey } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/navigation";

const MobileNav = lazy(() =>
  import("@/components/layout/mobile-nav").then((mod) => ({ default: mod.MobileNav })),
);

type SiteHeaderProps = {
  items: readonly NavItem[];
};

export function SiteHeader({ items }: SiteHeaderProps) {
  const t = useTranslations("Navigation");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const scrolled = useScrolled();
  const trackedIds = useMemo(() => items.map((item) => item.id), [items]);
  const activeSection = useActiveSection(trackedIds);
  const activeId = activeSection;

  function openMenu() {
    setMenuLoaded(true);
    setMenuOpen(true);
  }

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-200",
        scrolled
          ? "border-border bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75"
          : "border-transparent bg-bg",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-3">
        <Brand className="shrink-0" />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {items.map((item) => {
              const isActive =
                activeId === item.id ||
                (item.pageHref !== undefined &&
                  (pathname === item.pageHref || pathname?.endsWith(item.pageHref)));

              return (
                <li key={item.id}>
                  <SmoothHashLink
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "group relative inline-flex h-11 items-center rounded-lg px-2 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus xl:px-3",
                      isActive
                        ? "font-medium text-fg"
                        : "text-fg-muted hover:bg-surface-2/70 hover:text-fg",
                    )}
                  >
                    {t(navLabelKey(item.id))}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-2 bottom-1.5 h-px origin-left bg-accent transition-transform duration-300 group-hover:scale-x-100 xl:inset-x-3",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </SmoothHashLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button
            asChild
            size="sm"
            className="rounded-full px-4"
            data-magnetic=""
            data-magnetic-strength="0.16"
          >
            <SmoothHashLink href="/#contact">
              {t("letsTalk")}
              <ArrowUpRight aria-hidden="true" strokeWidth={1.9} />
            </SmoothHashLink>
          </Button>
        </div>

        <div className="flex items-center lg:hidden">
          <Button
            ref={menuButtonRef}
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t("openMenu")}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={openMenu}
            className="rounded-full"
          >
            <Menu aria-hidden="true" strokeWidth={1.9} />
          </Button>
          {menuLoaded ? (
            <Suspense fallback={null}>
              <MobileNav
                items={items}
                activeId={activeId}
                open={menuOpen}
                onOpenChange={setMenuOpen}
                // The header stays pinned at the top of the viewport, so focus
                // return needs no scroll. Without preventScroll, focusing the
                // sticky button shifts the page away from a section just
                // reached from the menu.
                onReturnFocus={() => menuButtonRef.current?.focus({ preventScroll: true })}
              />
            </Suspense>
          ) : null}
        </div>
      </Container>
    </header>
  );
}
