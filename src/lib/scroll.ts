import { prefersReducedMotion } from "@/lib/motion";

export type ScrollDirection = "up" | "down";

const MIN_SCROLL_DURATION = 380;
const MAX_SCROLL_DURATION = 650;
const SETTLE_DURATION = 340;
const SETTLE_DISTANCE = 16;

let activeSmoothCancel: (() => void) | null = null;
let activeSettle: Animation | null = null;

function getScrollPaddingTop(): number {
  const value = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  return Number.isFinite(value) && value > 0 ? value : 96;
}

function getMaxScrollTop(): number {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.max(0, max);
}

export function getTargetScrollTop(target: HTMLElement): number {
  const rect = target.getBoundingClientRect();
  const top = rect.top + window.scrollY - getScrollPaddingTop();
  return clamp(top, 0, getMaxScrollTop());
}

export function cancelScrollMotion(): void {
  activeSmoothCancel?.();
  activeSettle?.cancel();
  activeSettle = null;
  activeSmoothCancel = null;
}

/**
 * Play a short settle on a section after it has arrived. The settle mirrors
 * the direction of travel: moving down reveals content coming from below,
 * moving up reveals content coming from above.
 */
export function settleTarget(target: HTMLElement, direction: ScrollDirection): void {
  if (prefersReducedMotion() || target.id === "top") {
    return;
  }

  activeSettle?.cancel();
  const offset = direction === "down" ? SETTLE_DISTANCE : -SETTLE_DISTANCE;
  const animation = target.animate(
    [
      { opacity: 0.86, transform: `translate3d(0, ${offset}px, 0)` },
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
    ],
    {
      duration: SETTLE_DURATION,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    },
  );

  activeSettle = animation;

  void animation.finished
    .then(() => {
      if (activeSettle === animation) {
        activeSettle = null;
      }
    })
    .catch(() => {
      // The animation can be cancelled by a newer scroll motion.
    });
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Jump to a target immediately, for cross-page hash navigation. */
export function jumpToTarget(target: HTMLElement): void {
  const direction: ScrollDirection = getTargetScrollTop(target) >= window.scrollY ? "down" : "up";
  const top = getTargetScrollTop(target);
  window.scrollTo({ top, behavior: "instant" });
  settleTarget(target, direction);
}

const USER_NAVIGATION_KEYS = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];

/**
 * Scroll smoothly to a target, cancelably. A short settle plays on the
 * target once the scroll finishes. Speed is capped so navigation stays quick.
 */
export function scrollToTarget(target: HTMLElement, options: { settle?: boolean } = {}): void {
  const { settle = true } = options;
  const start = window.scrollY;
  const end = getTargetScrollTop(target);
  const distance = end - start;
  const direction: ScrollDirection = distance >= 0 ? "down" : "up";
  const shouldSettle = settle && Math.abs(distance) > 4;

  cancelScrollMotion();

  if (Math.abs(distance) <= 4 || prefersReducedMotion()) {
    window.scrollTo({ top: end, behavior: "instant" });
    if (shouldSettle) {
      settleTarget(target, direction);
    }
    return;
  }

  const duration = Math.min(
    MAX_SCROLL_DURATION,
    Math.max(MIN_SCROLL_DURATION, 260 + Math.abs(distance) * 0.16),
  );
  const started = performance.now();
  let frame = 0;
  let cancelled = false;

  const cleanup = () => {
    if (frame !== 0) {
      window.cancelAnimationFrame(frame);
    }

    window.removeEventListener("wheel", onUserInput);
    window.removeEventListener("touchstart", onUserInput);
    window.removeEventListener("pointerdown", onUserInput);
    window.removeEventListener("keydown", onUserInput);
    if (activeSmoothCancel === cancel) {
      activeSmoothCancel = null;
    }
  };

  const cancel = () => {
    if (cancelled) {
      return;
    }

    cancelled = true;
    cleanup();
  };

  const onUserInput = () => cancel();

  const onUserInputKey = (event: KeyboardEvent) => {
    if (USER_NAVIGATION_KEYS.includes(event.key)) {
      cancel();
    }
  };

  const tick = (now: number) => {
    if (cancelled) {
      return;
    }

    const progress = Math.min(1, (now - started) / duration);
    const eased = 1 - Math.pow(1 - progress, 4);
    window.scrollTo({ top: start + distance * eased, behavior: "instant" });

    if (progress < 1) {
      frame = window.requestAnimationFrame(tick);
    } else {
      cleanup();

      if (shouldSettle) {
        settleTarget(target, direction);
      }
    }
  };

  activeSmoothCancel = cancel;
  window.addEventListener("wheel", onUserInput, { passive: true });
  window.addEventListener("touchstart", onUserInput, { passive: true });
  window.addEventListener("pointerdown", onUserInput);
  window.addEventListener("keydown", onUserInputKey);

  frame = window.requestAnimationFrame(tick);
}
