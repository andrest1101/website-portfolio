"use client";

import { Sparkles, UserRound } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { ProfileImage } from "@/types/content";

type PortraitLensProps = {
  base: ProfileImage;
  overlay?: ProfileImage;
  sizes: string;
  labels: { showDragon: string; showPortrait: string };
  className?: string;
};

const LERP = 0.18;

function depth(scale: number): CSSProperties {
  return {
    "--depth-x": "6px",
    "--depth-y": "4px",
    "--depth-scale": scale,
  } as CSSProperties;
}

/**
 * Hero portrait with a pointer-following lens that reveals a second cutout.
 *
 * Both images share the same container, object-fit, and object-position, so
 * they never shift relative to each other. The lens uses a feathered radial
 * mask (with a clip-path fallback) and lerps toward the pointer in a single
 * requestAnimationFrame loop. Touch and keyboard users can swap the full
 * portrait with the toggle button instead.
 */
export function PortraitLens({ base, overlay, sizes, labels, className }: PortraitLensProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const state = useRef({ x: 50, y: 38, r: 0, targetX: 50, targetY: 38, targetR: 0, frame: 0 });
  const [showDragon, setShowDragon] = useState(false);
  const [overlayRequested, setOverlayRequested] = useState(false);

  const applyLens = useCallback(() => {
    const lens = lensRef.current;

    if (!lens) {
      return;
    }

    const current = state.current;
    lens.style.setProperty("--x", `${current.x.toFixed(2)}%`);
    lens.style.setProperty("--y", `${current.y.toFixed(2)}%`);
    lens.style.setProperty("--r", `${current.r.toFixed(1)}px`);
  }, []);

  // Keep the heavy dragon derivative off the critical path: it loads only
  // when the visitor shows intent (hover, focus, or the toggle).
  useEffect(() => {
    applyLens();
  }, [applyLens, overlayRequested]);

  useEffect(() => {
    if (showDragon) {
      return;
    }

    const frame = frameRef.current;

    if (!frame) {
      return;
    }

    const frameElement = frame;
    const current = state.current;

    function animate() {
      current.frame = 0;
      const ease = prefersReducedMotion() ? 1 : LERP;

      current.x += (current.targetX - current.x) * ease;
      current.y += (current.targetY - current.y) * ease;
      current.r += (current.targetR - current.r) * ease;
      applyLens();

      const settled =
        Math.abs(current.targetX - current.x) < 0.15 &&
        Math.abs(current.targetY - current.y) < 0.15 &&
        Math.abs(current.targetR - current.r) < 0.2;

      if (!settled) {
        current.frame = window.requestAnimationFrame(animate);
      }
    }

    function schedule() {
      if (current.frame === 0) {
        current.frame = window.requestAnimationFrame(animate);
      }
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") {
        return;
      }

      setOverlayRequested(true);
      const rect = frameElement.getBoundingClientRect();
      current.targetX = Math.min(
        100,
        Math.max(0, ((event.clientX - rect.left) / rect.width) * 100),
      );
      current.targetY = Math.min(
        100,
        Math.max(0, ((event.clientY - rect.top) / rect.height) * 100),
      );
      current.targetR = Math.round(Math.min(Math.max(rect.width * 0.32, 92), 150));
      schedule();
    }

    function handlePointerLeave() {
      current.targetR = 0;
      schedule();
    }

    frameElement.addEventListener("pointermove", handlePointerMove);
    frameElement.addEventListener("pointerleave", handlePointerLeave);

    if (current.targetR > 0) {
      schedule();
    }

    return () => {
      frameElement.removeEventListener("pointermove", handlePointerMove);
      frameElement.removeEventListener("pointerleave", handlePointerLeave);

      if (current.frame !== 0) {
        window.cancelAnimationFrame(current.frame);
        current.frame = 0;
      }
    };
  }, [applyLens, overlayRequested, showDragon]);

  function handleToggle() {
    const next = !showDragon;
    const current = state.current;

    setOverlayRequested(true);
    setShowDragon(next);

    if (next) {
      current.targetR = 0;
    } else {
      current.x = 50;
      current.y = 38;
      current.r = 0;
      current.targetX = 50;
      current.targetY = 38;
      current.targetR = 0;
    }

    applyLens();
  }

  return (
    <div
      ref={frameRef}
      className={cn("portrait-stage absolute inset-0 overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="technical-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)] opacity-25"
      />
      <div
        aria-hidden="true"
        className="portrait-glow absolute top-[38%] left-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg/30 to-transparent"
      />

      <div className="hero-depth absolute inset-0" style={depth(1.04)}>
        <Image
          src={base.src}
          alt={base.alt}
          fill
          priority
          sizes={sizes}
          quality={90}
          className={cn(
            "pointer-events-none object-contain object-center transition-opacity duration-300",
            showDragon && "opacity-0",
          )}
        />

        {overlay && overlayRequested ? (
          <div
            ref={lensRef}
            aria-hidden="true"
            className={cn(
              "portrait-lens pointer-events-none absolute inset-0",
              showDragon && "is-full",
            )}
          >
            {/* Static alignment nudge for the separately prepared cutouts; it never changes on hover. */}
            <Image
              src={overlay.src}
              alt=""
              fill
              sizes={sizes}
              quality={90}
              fetchPriority="low"
              className="-translate-x-[1%] translate-y-[7%] object-contain object-center"
            />
          </div>
        ) : null}
      </div>

      {overlay ? (
        <button
          type="button"
          onClick={handleToggle}
          onPointerEnter={() => setOverlayRequested(true)}
          onFocus={() => setOverlayRequested(true)}
          aria-pressed={showDragon}
          className="absolute top-3 left-3 z-30 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-bg/90 px-3 font-mono text-[0.625rem] tracking-[0.08em] text-fg uppercase backdrop-blur transition-colors duration-200 hover:border-accent/50 hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          {showDragon ? (
            <UserRound aria-hidden="true" className="size-3.5" strokeWidth={1.9} />
          ) : (
            <Sparkles aria-hidden="true" className="size-3.5" strokeWidth={1.9} />
          )}
          {showDragon ? labels.showPortrait : labels.showDragon}
        </button>
      ) : null}
    </div>
  );
}
