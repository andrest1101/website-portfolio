"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import type { RevealVariant } from "@/components/ui/reveal";
import {
  getReducedMotionQuery,
  MOTION_EVENT,
  prefersReducedMotion,
  syncMotionPreference,
} from "@/lib/motion";
import { clearMotionStyles, setMotionStyles } from "@/lib/motion-style";

// Pointer values are written through stylesheet rules (see motion-style.ts):
// React never sees attributes it did not render, and each update only
// invalidates the element the selector matches.
const HERO_SPOT_SELECTOR = ".hero-spotlight";
const HERO_DEPTH_SELECTOR = ".hero-depth";
const TILT_SELECTOR = "[data-tilt]:hover, [data-spotlight]:hover";
const MAGNETIC_SELECTOR = "[data-magnetic]:hover";
const PROGRESS_SELECTOR = ".scroll-progress";

const HERO_SPOT_PROPS = ["--hero-mx", "--hero-my"] as const;
const HERO_DEPTH_PROPS = ["--hero-px", "--hero-py"] as const;
const TILT_PROPS = ["--tilt-rx", "--tilt-ry", "--tilt-lift", "--tilt-mx", "--tilt-my"] as const;
const MAG_PROPS = ["--mag-x", "--mag-y"] as const;
const PROGRESS_PROPS = ["--scroll-progress"] as const;

const REVEAL_KEYFRAMES: Record<RevealVariant, Keyframe[]> = {
  up: [
    { opacity: 0, transform: "translate3d(0, 34px, 0)" },
    { opacity: 1, transform: "translate3d(0, 0, 0)" },
  ],
  left: [
    { opacity: 0, transform: "translate3d(-34px, 0, 0)" },
    { opacity: 1, transform: "translate3d(0, 0, 0)" },
  ],
  right: [
    { opacity: 0, transform: "translate3d(34px, 0, 0)" },
    { opacity: 1, transform: "translate3d(0, 0, 0)" },
  ],
  zoom: [
    { opacity: 0, transform: "translate3d(0, 26px, 0) scale(0.95)" },
    { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
  ],
  fade: [{ opacity: 0 }, { opacity: 1 }],
};

const FLIP_KEYFRAMES: Keyframe[] = [
  { opacity: 0, transform: "translate3d(0, 0.28em, 0) rotateX(-88deg)" },
  { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0deg)" },
];

const ENTRANCE_EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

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
 * - WAAPI-driven, progressive-enhancement scroll reveals and letter flips
 *
 * Continuous animations are pure CSS. Everything is disabled when the
 * visitor prefers reduced motion, unless they explicitly enable full motion.
 */
export function MotionController() {
  const pathname = usePathname();
  const [motionVersion, setMotionVersion] = useState(0);

  useEffect(() => {
    const handleMotionChange = () => setMotionVersion((version) => version + 1);
    const media = getReducedMotionQuery();

    window.addEventListener(MOTION_EVENT, handleMotionChange);
    media?.addEventListener("change", handleMotionChange);

    return () => {
      window.removeEventListener(MOTION_EVENT, handleMotionChange);
      media?.removeEventListener("change", handleMotionChange);
    };
  }, []);

  useEffect(() => {
    const reduceMotion = getReducedMotionQuery();

    let progressFrame = 0;
    let activeTilt: HTMLElement | null = null;
    let activeMagnetic: HTMLElement | null = null;

    const updateProgress = () => {
      progressFrame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setMotionStyles(PROGRESS_SELECTOR, { "--scroll-progress": value.toFixed(4) });
    };

    const requestProgress = () => {
      if (progressFrame !== 0) {
        return;
      }
      progressFrame = window.requestAnimationFrame(updateProgress);
    };

    const resetTilt = (isHero: boolean) => {
      if (isHero) {
        clearMotionStyles(HERO_SPOT_SELECTOR, HERO_SPOT_PROPS);
        clearMotionStyles(HERO_DEPTH_SELECTOR, HERO_DEPTH_PROPS);
      } else {
        clearMotionStyles(TILT_SELECTOR, TILT_PROPS);
      }
    };

    const resetMagnetic = () => {
      clearMotionStyles(MAGNETIC_SELECTOR, MAG_PROPS);
    };

    const clearAll = () => {
      if (activeTilt) {
        resetTilt(activeTilt.hasAttribute("data-hero-spotlight"));
        activeTilt = null;
      }
      if (activeMagnetic) {
        resetMagnetic();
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
        resetTilt(activeTilt.hasAttribute("data-hero-spotlight"));
        activeTilt = null;
      }

      if (activeMagnetic && activeMagnetic !== magneticCandidate) {
        resetMagnetic();
        activeMagnetic = null;
      }

      if (tiltCandidate) {
        activeTilt = tiltCandidate;
        const rect = tiltCandidate.getBoundingClientRect();

        if (rect.width > 0 && rect.height > 0) {
          const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
          const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

          if (tiltCandidate.hasAttribute("data-hero-spotlight")) {
            setMotionStyles(HERO_SPOT_SELECTOR, {
              "--hero-mx": `${(px * 100).toFixed(1)}%`,
              "--hero-my": `${(py * 100).toFixed(1)}%`,
            });
            setMotionStyles(HERO_DEPTH_SELECTOR, {
              "--hero-px": px.toFixed(3),
              "--hero-py": py.toFixed(3),
            });
          } else {
            setMotionStyles(TILT_SELECTOR, {
              "--tilt-mx": `${(px * 100).toFixed(1)}%`,
              "--tilt-my": `${(py * 100).toFixed(1)}%`,
            });
          }

          if (tiltCandidate.hasAttribute("data-tilt")) {
            const strength = Number(tiltCandidate.dataset.tiltStrength ?? "6");
            setMotionStyles(TILT_SELECTOR, {
              "--tilt-ry": `${((px - 0.5) * strength * 2).toFixed(2)}deg`,
              "--tilt-rx": `${((0.5 - py) * strength * 2).toFixed(2)}deg`,
              "--tilt-lift": "-9px",
            });
          }
        }
      }

      if (magneticCandidate) {
        activeMagnetic = magneticCandidate;
        const rect = magneticCandidate.getBoundingClientRect();
        const strength = Number(magneticCandidate.dataset.magneticStrength ?? "0.2");
        const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
        const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;

        setMotionStyles(MAGNETIC_SELECTOR, {
          "--mag-x": `${clamp(offsetX, 8).toFixed(1)}px`,
          "--mag-y": `${clamp(offsetY, 6).toFixed(1)}px`,
        });
      }
    };

    const handleReducedMotionChange = () => {
      syncMotionPreference();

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
      clearMotionStyles(PROGRESS_SELECTOR, PROGRESS_PROPS);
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

    // Restore the effective preference after locale switches or if the
    // attribute was lost during a client navigation.
    syncMotionPreference();

    if (prefersReducedMotion()) {
      return;
    }

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const staged = new Map<HTMLElement, Animation>();

    for (const element of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      const rect = element.getBoundingClientRect();

      // Content already in (or above) the viewport stays visible immediately.
      if (rect.top < viewportHeight * 0.92) {
        continue;
      }

      const variant = revealVariant(element.dataset.revealVariant);
      const animation = element.animate(REVEAL_KEYFRAMES[variant], {
        duration: 800,
        delay: Number(element.dataset.revealDelay ?? "0"),
        easing: ENTRANCE_EASING,
        fill: "both",
      });
      animation.pause();
      staged.set(element, animation);
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          const element = entry.target as HTMLElement;
          const animation = staged.get(element);

          if (!animation) {
            continue;
          }

          revealObserver.unobserve(element);

          if (prefersReducedMotion()) {
            animation.cancel();
            continue;
          }

          animation.play();
          void animation.finished
            .then(() => animation.cancel())
            .catch(() => {
              // Cancelled during cleanup.
            });
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 },
    );

    for (const element of staged.keys()) {
      revealObserver.observe(element);
    }

    const flipStaged = new Map<HTMLElement, Animation[]>();

    for (const heading of document.querySelectorAll<HTMLElement>("[data-flip-text]")) {
      const rect = heading.getBoundingClientRect();

      if (rect.top < viewportHeight * 0.92) {
        continue;
      }

      const computed = getComputedStyle(heading);
      const baseDelay = Number.parseFloat(computed.getPropertyValue("--flip-delay")) || 0;
      const stagger = Number.parseFloat(computed.getPropertyValue("--flip-stagger")) || 26;
      const animations = [...heading.querySelectorAll<HTMLElement>(".flip-char")].map(
        (character, index) => {
          const animation = character.animate(FLIP_KEYFRAMES, {
            duration: 700,
            delay: baseDelay + index * stagger,
            easing: ENTRANCE_EASING,
            fill: "both",
          });
          animation.pause();
          return animation;
        },
      );

      if (animations.length > 0) {
        flipStaged.set(heading, animations);
      }
    }

    const flipObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          const heading = entry.target as HTMLElement;
          const animations = flipStaged.get(heading);

          if (!animations) {
            continue;
          }

          flipObserver.unobserve(heading);

          if (prefersReducedMotion()) {
            for (const animation of animations) {
              animation.cancel();
            }
            continue;
          }

          for (const animation of animations) {
            animation.play();
            void animation.finished
              .then(() => animation.cancel())
              .catch(() => {
                // Cancelled during cleanup.
              });
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.15 },
    );

    for (const heading of flipStaged.keys()) {
      flipObserver.observe(heading);
    }

    return () => {
      revealObserver.disconnect();
      flipObserver.disconnect();

      for (const animation of staged.values()) {
        animation.cancel();
      }

      for (const animations of flipStaged.values()) {
        for (const animation of animations) {
          animation.cancel();
        }
      }
    };
  }, [motionVersion, pathname]);

  return <div className="scroll-progress" data-scroll-progress aria-hidden="true" />;
}
