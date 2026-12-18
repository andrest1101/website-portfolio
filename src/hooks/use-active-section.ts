"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

/**
 * Track which homepage section is currently in the reading band.
 *
 * Returns `null` on subpages and while no tracked section is in view (e.g. at
 * the top of the homepage, where the hero is active).
 */
export function useActiveSection(sectionIds: readonly string[]): string | null {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string | null>(null);
  const idsKey = sectionIds.join("|");
  const ids = useMemo(() => idsKey.split("|").filter(Boolean), [idsKey]);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const visibility = new Map<string, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibility.set(entry.target.id, entry.isIntersecting);
        }

        const current = ids.find((id) => visibility.get(id));
        setActiveId(current ?? null);
      },
      {
        // A narrow reading band around the upper-middle of the viewport.
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
    };
  }, [ids, pathname]);

  return pathname === "/" ? activeId : null;
}
