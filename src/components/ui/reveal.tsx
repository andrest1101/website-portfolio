"use client";

import { animate, useReducedMotion } from "motion/react";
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
 * is available and the visitor has not requested reduced motion.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;

    if (!element || shouldReduceMotion) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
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

    let controls: ReturnType<typeof animate> | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (!entry?.isIntersecting) {
          return;
        }

        observer.disconnect();
        controls = animate(
          element,
          { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] },
          {
            duration: 0.55,
            delay: delay / 1000,
            ease: [0.22, 1, 0.36, 1],
          },
        );

        void controls.finished
          .then(() => {
            element.style.opacity = "";
            element.style.transform = "";
          })
          .catch(() => {
            element.style.opacity = "";
            element.style.transform = "";
          });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      controls?.stop();
      element.style.opacity = "";
      element.style.transform = "";
    };
  }, [delay, shouldReduceMotion]);

  return (
    <div ref={ref} className={cn(className)} data-reveal="">
      {children}
    </div>
  );
}
