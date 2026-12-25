"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

import { consumePendingHash } from "@/lib/hash-scroll";
import { jumpToTarget, scrollToTarget } from "@/lib/scroll";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function findTarget(hash: string): HTMLElement | null {
  const id = decodeURIComponent(hash.slice(1));
  if (!id) {
    return null;
  }

  return document.getElementById(id);
}

/**
 * Finishes cross-page hash navigation before the new route paints, so the
 * route transition captures the page already scrolled to the target. Back and
 * forward hash changes keep the smooth scroll.
 */
export function HashScroll() {
  const pathname = usePathname();
  const frameRef = useRef(0);

  useIsomorphicLayoutEffect(() => {
    const pending = consumePendingHash();

    if (!pending) {
      return;
    }

    let attempts = 0;

    const apply = () => {
      const target = findTarget(pending);

      if (!target) {
        if (attempts < 60) {
          attempts += 1;
          frameRef.current = window.requestAnimationFrame(apply);
        }
        return;
      }

      jumpToTarget(target);
      history.replaceState(history.state, "", pending);
    };

    apply();

    return () => {
      if (frameRef.current !== 0) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [pathname]);

  useEffect(() => {
    const handleHashChange = () => {
      if (!window.location.hash) {
        return;
      }

      const target = findTarget(window.location.hash);

      if (target) {
        scrollToTarget(target);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return null;
}
