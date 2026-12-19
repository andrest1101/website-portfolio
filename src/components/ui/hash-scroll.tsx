"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { consumePendingHash } from "@/lib/hash-scroll";
import { prefersReducedMotion } from "@/lib/motion";

function scrollToHash(hash: string, attempts = 0): void {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));

  if (!target) {
    if (attempts < 60) {
      window.requestAnimationFrame(() => scrollToHash(hash, attempts + 1));
    }
    return;
  }

  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
  history.replaceState(null, "", hash);
}

/**
 * Finishes cross-page hash navigation after the new route renders, and keeps
 * back/forward hash changes smooth. Renders nothing.
 */
export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const pending = consumePendingHash();

    if (pending) {
      const timer = window.setTimeout(() => scrollToHash(pending), 220);
      return () => window.clearTimeout(timer);
    }
  }, [pathname]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return null;
}
