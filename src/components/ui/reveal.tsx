"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Progressive-enhancement reveal wrapper.
 *
 * Content is visible by default in the server-rendered HTML. Only elements
 * below the viewport are temporarily hidden after hydration, when JavaScript
 * is available and the visitor has not requested reduced motion. The motion
 * library is loaded on demand the first time a below-fold element enters the
 * viewport so it stays out of the initial page bundle.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element || !("IntersectionObserver" in window)) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = element.getBoundingClientRect();
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

    // Content already in (or above) the viewport stays visible immediately.
    if (rect.top < viewportHeight * 0.92) {
      return;
    }

    element.style.opacity = "0";
    element.style.transform = "translateY(14px)";

    let disposed = false;
    let controls: { stop: () => void } | undefined;

    const restore = () => {
      element.style.opacity = "";
      element.style.transform = "";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (!entry?.isIntersecting) {
          return;
        }

        observer.disconnect();

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          restore();
          return;
        }

        void import("motion/react").then(({ animate }) => {
          if (disposed) {
            restore();
            return;
          }

          const animation = animate(
            element,
            { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] },
            {
              duration: 0.55,
              delay: delay / 1000,
              ease: [0.22, 1, 0.36, 1],
            },
          );

          controls = animation;
          void animation.finished.then(restore).catch(restore);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );

    observer.observe(element);

    return () => {
      disposed = true;
      observer.disconnect();
      controls?.stop();
      restore();
    };
  }, [delay]);

  return (
    <div ref={ref} className={cn(className)} data-reveal="">
      {children}
    </div>
  );
}
