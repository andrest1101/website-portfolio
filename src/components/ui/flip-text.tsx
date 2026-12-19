import type { CSSProperties, ElementType } from "react";

import { cn } from "@/lib/utils";

type FlipStyle = CSSProperties & {
  "--flip-index"?: number;
  "--flip-delay"?: string;
  "--flip-stagger"?: string;
};

type FlipTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Delay before the first character flips, in milliseconds. */
  delay?: number;
  /** Extra delay per character, in milliseconds. */
  stagger?: number;
};

/**
 * Letter-flip heading text.
 *
 * The accessible text stays in the document as plain text; the animated
 * glyphs are hidden from assistive technology. Characters are only armed and
 * hidden by `MotionController` after hydration, so no-JS and reduced-motion
 * visitors always see the full title immediately.
 */
export function FlipText({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  stagger = 26,
}: FlipTextProps) {
  const words = text.split(" ");
  let characterIndex = 0;

  return (
    <Tag
      className={cn("flip-text", className)}
      data-flip-text=""
      style={
        {
          "--flip-delay": `${delay}ms`,
          "--flip-stagger": `${stagger}ms`,
        } as FlipStyle
      }
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="flip-text-visual">
        {words.map((word, wordIndex) => (
          <span key={`${word}-${wordIndex}`} className="flip-word">
            {[...word].map((character, index) => {
              const flipIndex = characterIndex;
              characterIndex += 1;

              return (
                <span
                  key={`${character}-${index}`}
                  className="flip-char"
                  style={{ "--flip-index": flipIndex } as FlipStyle}
                >
                  {character}
                </span>
              );
            })}
            {wordIndex < words.length - 1 ? <span className="flip-space">&nbsp;</span> : null}
          </span>
        ))}
      </span>
    </Tag>
  );
}
