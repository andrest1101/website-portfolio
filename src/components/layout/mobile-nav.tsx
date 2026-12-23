"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SmoothHashLink } from "@/components/ui/smooth-hash-link";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { MotionToggle } from "@/components/layout/motion-toggle";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { navLabelKey } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/navigation";

type MobileNavProps = {
  items: readonly NavItem[];
  activeId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Returns focus to the header menu button when the sheet closes. */
  onReturnFocus: () => void;
};

/**
 * Mobile navigation sheet. Loaded on demand the first time the menu is opened
 * so the dialog primitive stays out of the initial page bundle.
 */
export function MobileNav({ items, activeId, open, onOpenChange, onReturnFocus }: MobileNavProps) {
  const t = useTranslations("Navigation");
  const tMenu = useTranslations("MobileMenu");
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-[min(22rem,88vw)] gap-0 p-0"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          onReturnFocus();
        }}
      >
        <SheetHeader className="border-b border-border px-6 py-5 pr-16 text-left">
          <SheetTitle className="font-heading text-lg font-semibold tracking-tight text-fg">
            {tMenu("title")}
          </SheetTitle>
          <SheetDescription className="text-sm text-fg-muted">
            {tMenu("description")}
          </SheetDescription>
        </SheetHeader>

        <nav aria-label={t("mobilePrimary")} className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive =
                activeId === item.id ||
                (item.pageHref !== undefined &&
                  (pathname === item.pageHref || pathname?.endsWith(item.pageHref)));

              return (
                <li key={item.id}>
                  <SheetClose asChild>
                    <SmoothHashLink
                      href={item.href}
                      deferScroll
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-12 items-center justify-between gap-3 rounded-xl px-4 font-heading text-base font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus",
                        isActive
                          ? "bg-surface-2 text-fg"
                          : "text-fg-muted hover:bg-surface-2/70 hover:text-fg",
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-1.5 rounded-full",
                            isActive ? "bg-accent" : "bg-border",
                          )}
                        />
                        {t(navLabelKey(item.id))}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 text-fg-muted"
                        strokeWidth={1.9}
                      />
                    </SmoothHashLink>
                  </SheetClose>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-4 border-t border-border px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <span className="eyebrow">{tMenu("language")}</span>
            <LanguageSwitcher variant="options" />
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="eyebrow">{tMenu("theme")}</span>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="eyebrow">{tMenu("motion")}</span>
            <MotionToggle showLabel />
          </div>
          <SheetClose asChild>
            <SmoothHashLink
              href="/#contact"
              deferScroll
              className={cn(
                buttonVariants({ variant: "primary", size: "lg" }),
                "w-full rounded-full",
              )}
            >
              {t("letsTalk")}
              <ArrowUpRight aria-hidden="true" strokeWidth={1.9} />
            </SmoothHashLink>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
