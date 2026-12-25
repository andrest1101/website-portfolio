"use client";

import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

import { LocalizedLink } from "@/components/ui/localized-link";
import type { Locale } from "@/i18n/routing";
import { setPendingHash } from "@/lib/hash-scroll";
import { localeHref } from "@/lib/href";
import { scrollToTarget } from "@/lib/scroll";

type SmoothHashLinkProps = ComponentProps<typeof LocalizedLink> & {
  /** Extra callback for closing menus after an in-page jump. */
  onNavigate?: () => void;
  transitionTypes?: string[];
  /**
   * Wait until an open sheet releases its body scroll lock before scrolling.
   * Without this, a same-page jump started while the mobile sheet is closing
   * gets cut off when the lock is released mid-scroll.
   */
  deferScroll?: boolean;
};

/**
 * Internal link that turns same-page hash targets into a smooth scroll instead
 * of a router navigation. Cross-page hash links navigate without the browser's
 * instant jump, then `HashScroll` scrolls to the target once the page renders.
 */
export function SmoothHashLink({
  href,
  onClick,
  onNavigate,
  deferScroll = false,
  transitionTypes,
  ...props
}: SmoothHashLinkProps) {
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
      history.replaceState(history.state, "", `${url.pathname}${url.search}${url.hash}`);

      const scroll = () => {
        scrollToTarget(target);
      };

      if (deferScroll) {
        // Radix keeps `data-scroll-locked` on <body> until the sheet's exit
        // animation unmounts its scroll lock; scroll once it is released.
        const scrollWhenReleased = () => {
          if (document.body.hasAttribute("data-scroll-locked")) {
            window.requestAnimationFrame(scrollWhenReleased);
            return;
          }

          scroll();
        };

        window.requestAnimationFrame(scrollWhenReleased);
      } else {
        scroll();
      }

      onNavigate?.();
      return;
    }

    event.preventDefault();
    setPendingHash(url.hash);

    let types = transitionTypes;

    if (!types) {
      const isHomePath = (path: string) => path === "/" || path === `/${locale}`;
      if (isHomePath(url.pathname) && !isHomePath(window.location.pathname)) {
        types = ["nav-back"];
      }
    }

    router.push(`${url.pathname}${url.search}`, {
      scroll: false,
      ...(types ? { transitionTypes: types } : {}),
    });
    onNavigate?.();
  }

  return <LocalizedLink href={href} onClick={handleClick} {...props} />;
}
