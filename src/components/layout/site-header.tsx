"use client";

import { ArrowRight, ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Brand } from "@/components/layout/brand";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Container } from "@/components/ui/container";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/navigation";

type SiteHeaderProps = {
  items: readonly NavItem[];
};

export function SiteHeader({ items }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const trackedIds = useMemo(
    () => items.filter((item) => item.id !== "top").map((item) => item.id),
    [items],
  );
  const activeSection = useActiveSection(trackedIds);
  const activeId = activeSection ?? "top";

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
              const isActive = activeId === item.id;

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative inline-flex h-11 items-center rounded-lg px-3 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                      isActive
                        ? "font-medium text-fg"
                        : "text-fg-muted hover:bg-surface-2/70 hover:text-fg",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 bottom-1.5 h-px origin-left bg-accent transition-transform duration-200",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button asChild size="sm" className="rounded-full px-4">
            <Link href="/#contact">
              Let&apos;s talk
              <ArrowUpRight aria-hidden="true" strokeWidth={1.9} />
            </Link>
          </Button>
        </div>

        <div className="flex items-center lg:hidden">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="rounded-full"
              >
                <Menu aria-hidden="true" strokeWidth={1.9} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(22rem,88vw)] gap-0 p-0">
              <SheetHeader className="border-b border-border px-6 py-5 pr-16 text-left">
                <SheetTitle className="font-heading text-lg font-semibold tracking-tight text-fg">
                  Menu
                </SheetTitle>
                <SheetDescription className="text-sm text-fg-muted">
                  Jump to a section or switch the color theme.
                </SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile primary" className="flex-1 overflow-y-auto px-4 py-4">
                <ul className="flex flex-col gap-1">
                  {items.map((item) => {
                    const isActive = activeId === item.id;

                    return (
                      <li key={item.id}>
                        <SheetClose asChild>
                          <Link
                            href={item.href}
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
                              {item.label}
                            </span>
                            <ArrowRight
                              aria-hidden="true"
                              className="size-4 text-fg-muted"
                              strokeWidth={1.9}
                            />
                          </Link>
                        </SheetClose>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-auto flex flex-col gap-4 border-t border-border px-6 py-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="eyebrow">Theme</span>
                  <ThemeToggle />
                </div>
                <SheetClose asChild>
                  <Link
                    href="/#contact"
                    className={cn(
                      buttonVariants({ variant: "primary", size: "lg" }),
                      "w-full rounded-full",
                    )}
                  >
                    Let&apos;s talk
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.9} />
                  </Link>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
