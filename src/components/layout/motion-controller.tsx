"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import type { RevealVariant } from "@/components/ui/reveal";
import { getReducedMotionQuery, MOTION_EVENT, prefersReducedMotion } from "@/lib/motion";

const TILT_PROPS = ["--rx", "--ry", "--lift"] as const;
const SPOT_PROPS = ["--mx", "--my"] as const;
const MAG_PROPS = ["--tx", "--ty"] as const;

const REVEAL_STYLES: Record<RevealVariant, { opacity: string; transform: string }> = {
  up: { opacity: "0", transform: "translate3d(0, 34px, 0)" },
  left: { opacity: "0", transform: "translate3d(-34px, 0, 0)" },
  right: { opacity: "0", transform: "translate3d(34px, 0, 0)" },
  zoom: { opacity: "0", transform: "translate3d(0, 26px, 0) scale(0.95)" },
  fade: { opacity: "0", transform: "none" },
};

const REVEAL_ANIMATIONS: Record<RevealVariant, { opacity: number[]; transform?: string[] }> = {
  up: {
    opacity: [0, 1],
    transform: ["translate3d(0, 34px, 0)", "translate3d(0, 0, 0)"],
  },
  left: {
    opacity: [0, 1],
    transform: ["translate3d(-34px, 0, 0)", "translate3d(0, 0, 0)"],
  },
  right: {
    opacity: [0, 1],
    transform: ["translate3d(34px, 0, 0)", "translate3d(0, 0, 0)"],
  },
  zoom: {
    opacity: [0, 1],
    transform: ["translate3d(0, 26px, 0) scale(0.95)", "translate3d(0, 0, 0) scale(1)"],
  },
  fade: {
    opacity: [0, 1],
  },
};

function clamp(value: number, max: number): number {
  return Math.max(-max, Math.min(max, value));
}

function revealVariant(value: string | undefined): RevealVariant {
  return value === "left" || value === "right" || value === "zoom" || value === "fade"
    ? value
    : "up";
}

/**
 * Small global interaction layer for the expressive motion system:
 * - reading-progress indicator
 * - pointer-driven tilt and spotlight for cards (fine pointers only)
 * - magnetic buttons
 * - lazy, progressive-enhancement scroll reveals for `[data-reveal]`
 *
 * Continuous animations are pure CSS. Everything is disabled when the
 * visitor prefers reduced motion.
 */
export function MotionController() {
  const pathname = usePathname();
  const [motionVersion, setMotionVersion] = useState(0);

  useEffect(() => {
    const handleMotionChange = () => setMotionVersion((version) => version + 1);
    window.addEventListener(MOTION_EVENT, handleMotionChange);

    return () => window.removeEventListener(MOTION_EVENT, handleMotionChange);
  }, []);

  useEffect(() => {
    const reduceMotion = getReducedMotionQuery();
    const progress = document.querySelector<HTMLElement>("[data-scroll-progress]");

    let progressFrame = 0;
    let activeTilt: HTMLElement | null = null;
    let activeMagnetic: HTMLElement | null = null;

    const updateProgress = () => {
      progressFrame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress?.style.setProperty("--scroll-progress", value.toFixed(4));
    };

    const requestProgress = () => {
      if (progressFrame !== 0) {
        return;
      }
      progressFrame = window.requestAnimationFrame(updateProgress);
    };

    const resetTilt = (element: HTMLElement) => {
      for (const prop of TILT_PROPS) {
        element.style.removeProperty(prop);
      }
      for (const prop of SPOT_PROPS) {
        element.style.removeProperty(prop);
      }
      element.classList.remove("is-tilting");
    };

    const resetMagnetic = (element: HTMLElement) => {
      for (const prop of MAG_PROPS) {
        element.style.removeProperty(prop);
      }
      element.classList.remove("is-magnet");
    };

    const clearAll = () => {
      if (activeTilt) {
        resetTilt(activeTilt);
        activeTilt = null;
      }
      if (activeMagnetic) {
        resetMagnetic(activeMagnetic);
        activeMagnetic = null;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (
        event.pointerType === "touch" ||
        prefersReducedMotion() ||
        !window.matchMedia("(pointer: fine)").matches
      ) {
        clearAll();
        return;
      }

      const target = event.target instanceof Element ? event.target : null;

      const tiltCandidate = target?.closest<HTMLElement>(
        "[data-tilt], [data-spotlight], [data-hero-spotlight]",
      );
      const magneticCandidate = target?.closest<HTMLElement>("[data-magnetic]");

      if (activeTilt && activeTilt !== tiltCandidate) {
        resetTilt(activeTilt);
        activeTilt = null;
      }

      if (activeMagnetic && activeMagnetic !== magneticCandidate) {
        resetMagnetic(activeMagnetic);
        activeMagnetic = null;
      }

      if (tiltCandidate) {
        activeTilt = tiltCandidate;
        const rect = tiltCandidate.getBoundingClientRect();

        if (rect.width > 0 && rect.height > 0) {
          const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
          const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

          tiltCandidate.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
          tiltCandidate.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);

          if (tiltCandidate.hasAttribute("data-tilt")) {
            const strength = Number(tiltCandidate.dataset.tiltStrength ?? "6");
            tiltCandidate.classList.add("is-tilting");
            tiltCandidate.style.setProperty("--ry", `${((px - 0.5) * strength * 2).toFixed(2)}deg`);
            tiltCandidate.style.setProperty("--rx", `${((0.5 - py) * strength * 2).toFixed(2)}deg`);
            tiltCandidate.style.setProperty("--lift", "-9px");
          }
        }
      }

      if (magneticCandidate) {
        activeMagnetic = magneticCandidate;
        const rect = magneticCandidate.getBoundingClientRect();
        const strength = Number(magneticCandidate.dataset.magneticStrength ?? "0.2");
        const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
        const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;

        magneticCandidate.classList.add("is-magnet");
        magneticCandidate.style.setProperty("--tx", `${clamp(offsetX, 8).toFixed(1)}px`);
        magneticCandidate.style.setProperty("--ty", `${clamp(offsetY, 6).toFixed(1)}px`);
      }
    };

    const handleReducedMotionChange = () => {
      if (prefersReducedMotion()) {
        clearAll();
      }
      updateProgress();
    };

    updateProgress();
    window.addEventListener("scroll", requestProgress, { passive: true });
    window.addEventListener("resize", requestProgress);
    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", clearAll);
    window.addEventListener("blur", clearAll);
    reduceMotion?.addEventListener("change", handleReducedMotionChange);
    window.addEventListener(MOTION_EVENT, handleReducedMotionChange);

    return () => {
      if (progressFrame !== 0) {
        window.cancelAnimationFrame(progressFrame);
      }
      clearAll();
      window.removeEventListener("scroll", requestProgress);
      window.removeEventListener("resize", requestProgress);
      document.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", clearAll);
      window.removeEventListener("blur", clearAll);
      reduceMotion?.removeEventListener("change", handleReducedMotionChange);
      window.removeEventListener(MOTION_EVENT, handleReducedMotionChange);
    };
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      return;
    }

    if (prefersReducedMotion()) {
      return;
    }

    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const staged = new Map<
      HTMLElement,
      { variant: RevealVariant; delay: number; disposed: boolean; controls?: { stop: () => void } }
    >();

    for (const element of elements) {
      const rect = element.getBoundingClientRect();

      // Content already in (or above) the viewport stays visible immediately.
      if (rect.top < viewportHeight * 0.92) {
        continue;
      }

      const variant = revealVariant(element.dataset.revealVariant);
      const initial = REVEAL_STYLES[variant];
      element.style.opacity = initial.opacity;
      element.style.transform = initial.transform;
      staged.set(element, {
        variant,
        delay: Number(element.dataset.revealDelay ?? "0"),
        disposed: false,
      });
    }

    let observer: IntersectionObserver | undefined;
    const flipObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          entry.target.classList.add("is-flipped");
          flipObserver.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.15 },
    );

    for (const element of document.querySelectorAll<HTMLElement>("[data-flip-text]")) {
      const rect = element.getBoundingClientRect();

      if (rect.top < viewportHeight * 0.92) {
        element.classList.add("is-flipped");
        continue;
      }

      element.setAttribute("data-flip-armed", "");
      flipObserver.observe(element);
    }

    if (staged.size > 0) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              continue;
            }

            const element = entry.target as HTMLElement;
            const config = staged.get(element);

            if (!config) {
              continue;
            }

            observer?.unobserve(element);

            const restore = () => {
              element.style.opacity = "";
              element.style.transform = "";
            };

            if (prefersReducedMotion()) {
              restore();
              continue;
            }

            void import("motion/react").then(({ animate }) => {
              if (config.disposed) {
                restore();
                return;
              }

              const animation = animate(element, REVEAL_ANIMATIONS[config.variant], {
                duration: 0.8,
                delay: config.delay / 1000,
                ease: [0.16, 1, 0.3, 1],
              });

              config.controls = animation;
              void animation.finished.then(restore).catch(restore);
            });
          }
        },
        { rootMargin: "0px 0px -7% 0px", threshold: 0.06 },
      );

      for (const element of staged.keys()) {
        observer.observe(element);
      }
    }

    return () => {
      observer?.disconnect();
      flipObserver.disconnect();

      for (const [element, config] of staged) {
        config.disposed = true;
        config.controls?.stop();
        element.style.opacity = "";
        element.style.transform = "";
      }

      for (const element of document.querySelectorAll<HTMLElement>("[data-flip-text]")) {
        element.removeAttribute("data-flip-armed");
        element.classList.remove("is-flipped");
      }
    };
  }, [motionVersion, pathname]);

  return <div className="scroll-progress" data-scroll-progress aria-hidden="true" />;
}
