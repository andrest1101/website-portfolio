"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { MOTION_EVENT, prefersReducedMotion } from "@/lib/motion";
import { clearMotionStyles, setMotionStyles } from "@/lib/motion-style";
import type { SkillGroup } from "@/types/content";

const MARQUEE_SELECTOR = ".marquee-track";
const MARQUEE_PROPS = ["--marquee-x"] as const;

const MARQUEE_CATEGORY_IDS = [
  "languages",
  "apps-frontend",
  "backend-data",
  "ai-vision",
  "design-engineering",
  "workflow",
] as const;

const AUTO_SPEED = 0.45;
const FRICTION = 0.945;
const MIN_VELOCITY = 0.04;
const MAX_VELOCITY = 45;

function getToolkitItems(skillGroups: readonly SkillGroup[]): string[] {
  const items: string[] = [];

  for (const group of skillGroups) {
    if (!(MARQUEE_CATEGORY_IDS as readonly string[]).includes(group.id)) {
      continue;
    }

    for (const rawItem of group.items) {
      const item = rawItem.replace(/\s*\([^)]*\)\s*$/, "").trim();
      const words = item.split(/\s+/).filter(Boolean);

      // Keep the strip punchy: short tool names only.
      if (words.length === 0 || words.length > 3 || items.includes(item)) {
        continue;
      }

      items.push(item);
    }
  }

  return items;
}

/**
 * Toolkit strip under the hero.
 *
 * Auto-scrolls slowly and can be dragged with mouse, pen, or touch (with
 * momentum), panned with the arrow keys, and paused on hover/focus. The first
 * list is real content for assistive technology; the second is a visual
 * duplicate for the seamless loop. Under reduced motion the automatic scroll
 * stops, but manual dragging still works.
 */
export function TechMarquee({ skills }: { skills: readonly SkillGroup[] }) {
  const t = useTranslations("Toolkit");
  const items = getToolkitItems(skills);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track) {
      return;
    }

    let loopWidth = track.scrollWidth / 2;
    let offset = 0;
    let velocity = 0;
    let dragging = false;
    let pointerId: number | null = null;
    let lastX = 0;
    let lastTime = 0;
    let hovering = false;
    let focused = false;
    let paused = false;
    let inView = false;
    let frame = 0;

    const resizeObserver = new ResizeObserver(() => {
      loopWidth = track.scrollWidth / 2;
    });
    resizeObserver.observe(track);

    const wrap = (value: number) => {
      if (loopWidth <= 0) {
        return 0;
      }

      const wrapped = value % loopWidth;
      return wrapped < 0 ? wrapped + loopWidth : wrapped;
    };

    const render = () => {
      setMotionStyles(MARQUEE_SELECTOR, { "--marquee-x": `${-offset.toFixed(2)}px` });
    };

    const start = () => {
      if (inView && frame === 0) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const tick = () => {
      frame = 0;

      if (!inView) {
        return;
      }

      if (!dragging) {
        if (Math.abs(velocity) > MIN_VELOCITY) {
          offset = wrap(offset + velocity);
          velocity *= FRICTION;
          render();
        } else {
          velocity = 0;

          if (!hovering && !focused && !paused && !prefersReducedMotion()) {
            offset = wrap(offset + AUTO_SPEED);
            render();
          }
        }
      }

      const shouldContinue =
        !dragging &&
        (Math.abs(velocity) > MIN_VELOCITY ||
          (!hovering && !focused && !paused && !prefersReducedMotion()));

      if (shouldContinue) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    const visibilityObserver = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? false;

      if (inView) {
        start();
      } else {
        stop();
      }
    });
    visibilityObserver.observe(viewport);

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      dragging = true;
      velocity = 0;
      pointerId = event.pointerId;
      lastX = event.clientX;
      lastTime = performance.now();
      viewport.setPointerCapture(event.pointerId);
      document.documentElement.classList.add("is-dragging");
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) {
        return;
      }

      const now = performance.now();
      const deltaX = event.clientX - lastX;
      const deltaTime = Math.max(1, now - lastTime);

      offset = wrap(offset - deltaX);
      velocity = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, (-deltaX / deltaTime) * 16.67));
      lastX = event.clientX;
      lastTime = now;
      render();
    };

    const endDrag = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== pointerId) {
        return;
      }

      dragging = false;
      pointerId = null;
      document.documentElement.classList.remove("is-dragging");
      start();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
        return;
      }

      event.preventDefault();
      velocity = event.key === "ArrowRight" ? 26 : -26;
      start();
    };

    const handlePointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        hovering = true;
      }
    };

    const handlePointerLeave = () => {
      hovering = false;
      start();
    };

    const handleFocus = () => {
      focused = true;
    };

    const handleBlur = () => {
      focused = false;
      start();
    };

    const handleVisibility = () => {
      paused = document.hidden;

      if (paused) {
        stop();
      } else {
        start();
      }
    };

    const handleMotionChange = () => {
      start();
    };

    viewport.addEventListener("pointerdown", handlePointerDown);
    viewport.addEventListener("pointermove", handlePointerMove);
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
    viewport.addEventListener("pointerenter", handlePointerEnter);
    viewport.addEventListener("pointerleave", handlePointerLeave);
    viewport.addEventListener("focus", handleFocus);
    viewport.addEventListener("blur", handleBlur);
    viewport.addEventListener("keydown", handleKeyDown);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener(MOTION_EVENT, handleMotionChange);

    render();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.documentElement.classList.remove("is-dragging");
      clearMotionStyles(MARQUEE_SELECTOR, MARQUEE_PROPS);
      viewport.removeEventListener("pointerdown", handlePointerDown);
      viewport.removeEventListener("pointermove", handlePointerMove);
      viewport.removeEventListener("pointerup", endDrag);
      viewport.removeEventListener("pointercancel", endDrag);
      viewport.removeEventListener("pointerenter", handlePointerEnter);
      viewport.removeEventListener("pointerleave", handlePointerLeave);
      viewport.removeEventListener("focus", handleFocus);
      viewport.removeEventListener("blur", handleBlur);
      viewport.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener(MOTION_EVENT, handleMotionChange);
    };
  }, []);

  if (items.length === 0) {
    return null;
  }

  const track = (duplicate: boolean) => (
    <ul
      aria-hidden={duplicate ? true : undefined}
      className="marquee-list flex shrink-0 items-center"
    >
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-5 font-heading text-lg font-semibold tracking-[-0.02em] text-fg/80 sm:px-7 sm:text-2xl">
            {item}
          </span>
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-accent" />
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-labelledby="toolkit-title"
      className="relative overflow-hidden border-y border-border bg-surface/70"
    >
      <h2 id="toolkit-title" className="sr-only">
        {t("title")}
      </h2>
      <p id="toolkit-hint" className="sr-only">
        {t("hint")}
      </p>
      <div
        ref={viewportRef}
        role="group"
        tabIndex={0}
        aria-labelledby="toolkit-title"
        aria-describedby="toolkit-hint"
        className="marquee group relative flex cursor-grab touch-pan-y overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] py-4 select-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus sm:py-5"
      >
        <div ref={trackRef} className="marquee-track flex w-max will-change-transform">
          {track(false)}
          {track(true)}
        </div>
      </div>
    </section>
  );
}
