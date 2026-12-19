import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type RevealVariant = "up" | "left" | "right" | "zoom" | "fade";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
};

/**
 * Progressive-enhancement reveal wrapper.
 *
 * This renders plain markup: content is visible by default in the
 * server-rendered HTML. The global `MotionController` upgrades below-fold
 * elements after hydration, when JavaScript is available and the visitor has
 * not requested reduced motion, loading the motion library on demand.
 */
export function Reveal({ children, className, delay = 0, variant = "up" }: RevealProps) {
  return (
    <div
      className={cn(className)}
      data-reveal=""
      data-reveal-variant={variant}
      data-reveal-delay={delay > 0 ? delay : undefined}
    >
      {children}
    </div>
  );
}
