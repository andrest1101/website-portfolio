import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  titleId?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
};

/** Shared homepage/subpage section rhythm with anchor offset and container. */
export function Section({ id, titleId, className, containerClassName, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn("scroll-mt-20 border-t border-border py-16 md:py-24 lg:py-28", className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
