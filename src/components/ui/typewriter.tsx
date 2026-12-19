"use client";

import { useEffect, useRef } from "react";

import { getReducedMotionQuery, MOTION_EVENT, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type TypewriterProps = {
  phrases: readonly string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  holdTime?: number;
};

/**
 * Cycles through short, verified phrases with a typewriter effect.
 *
 * The first phrase is rendered in the server HTML and the animated copy is
 * aria-hidden, so content is complete without JavaScript. The loop stops under
 * reduced motion (unless the visitor enables full motion) and updates the DOM
 * directly instead of re-rendering React on every keystroke.
 */
export function Typewriter({
  phrases,
  className,
  typeSpeed = 60,
  deleteSpeed = 28,
  holdTime = 2800,
}: TypewriterProps) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = textRef.current;

    if (!element || phrases.length === 0) {
      return;
    }

    let timer = 0;
    let phraseIndex = 0;
    let characterIndex = phrases[0]?.length ?? 0;
    let deleting = false;

    const write = (value: string) => {
      element.textContent = value;
    };

    const step = () => {
      if (prefersReducedMotion()) {
        write(phrases[0] ?? "");
        return;
      }

      const phrase = phrases[phraseIndex] ?? "";

      if (!deleting) {
        characterIndex += 1;
        write(phrase.slice(0, characterIndex));

        if (characterIndex >= phrase.length) {
          deleting = true;
          timer = window.setTimeout(step, holdTime);
          return;
        }

        timer = window.setTimeout(step, typeSpeed);
        return;
      }

      characterIndex -= 1;
      write(phrase.slice(0, characterIndex));

      if (characterIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        timer = window.setTimeout(step, 320);
        return;
      }

      timer = window.setTimeout(step, deleteSpeed);
    };

    const restart = () => {
      window.clearTimeout(timer);

      if (prefersReducedMotion()) {
        write(phrases[0] ?? "");
        return;
      }

      phraseIndex = 0;
      characterIndex = 0;
      deleting = false;
      write("");
      timer = window.setTimeout(step, 200);
    };

    timer = window.setTimeout(step, holdTime);

    const media = getReducedMotionQuery();
    media?.addEventListener("change", restart);
    window.addEventListener(MOTION_EVENT, restart);

    return () => {
      window.clearTimeout(timer);
      media?.removeEventListener("change", restart);
      window.removeEventListener(MOTION_EVENT, restart);
    };
  }, [phrases, typeSpeed, deleteSpeed, holdTime]);

  return (
    <span className={cn("inline-flex min-w-0 items-baseline gap-1", className)}>
      <span className="sr-only">{phrases.join(" · ")}</span>
      <span aria-hidden="true" className="inline-flex min-w-0 items-baseline gap-1">
        <span ref={textRef}>{phrases[0]}</span>
        <span className="typewriter-caret inline-block h-[0.95em] w-[2px] translate-y-[0.1em] bg-accent" />
      </span>
    </span>
  );
}
