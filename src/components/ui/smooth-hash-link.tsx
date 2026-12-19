"use client";

import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

import { LocalizedLink } from "@/components/ui/localized-link";
import type { Locale } from "@/i18n/routing";
import { setPendingHash } from "@/lib/hash-scroll";
import { localeHref } from "@/lib/href";
import { prefersReducedMotion } from "@/lib/motion";

type SmoothHashLinkProps = ComponentProps<typeof LocalizedLink> & {
  /** Extra callback for closing menus after an in-page jump. */
  onNavigate?: () => void;
};

/**
 * Internal link that turns same-page hash targets into a smooth scroll instead
 * of a router navigation. Cross-page hash links navigate without the browser's
 * instant jump, then `HashScroll` animates to the target once the page renders.
 */
export function SmoothHashLink({ href, onClick, onNavigate, ...props }: SmoothHashLinkProps) {
  const locale = useLocale() as Locale;
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (event.defaultPrevented || typeof href !== "string") {
      return;
    }

    if (!href.startsWith("/") || href.startsWith("//")) {
      return;
    }

    const url = new URL(localeHref(locale, href), window.location.origin);

    if (!url.hash) {
      return;
    }

    if (url.pathname === window.location.pathname) {
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));

      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
      history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
      onNavigate?.();
      return;
    }

    event.preventDefault();
    setPendingHash(url.hash);
    router.push(`${url.pathname}${url.search}`, { scroll: false });
    onNavigate?.();
  }

  return <LocalizedLink href={href} onClick={handleClick} {...props} />;
}
