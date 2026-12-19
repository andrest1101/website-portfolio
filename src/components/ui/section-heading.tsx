import * as React from "react";

import { FlipText } from "@/components/ui/flip-text";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  titleId?: string;
};

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleId,
}: SectionHeadingProps) {
  return (
    <div
      className={cn("relative max-w-3xl", align === "center" && "mx-auto text-center", className)}
    >
      <span
        aria-hidden="true"
        className="ghost-index absolute -top-11 -right-2 hidden text-[7.5rem] sm:block lg:-right-20 lg:text-[9.5rem]"
      >
        {index}
      </span>
      <div className="relative flex items-center gap-3">
        <span className="eyebrow text-accent-strong">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        <span className="eyebrow shrink-0">{eyebrow}</span>
        <span aria-hidden="true" className="rule-grow h-px min-w-4 flex-1 bg-border" />
      </div>
      <h2 id={titleId} className="type-h2 relative mt-5">
        {typeof title === "string" ? <FlipText text={title} /> : title}
      </h2>
      {description ? <p className="type-lead measure relative mt-4">{description}</p> : null}
    </div>
  );
}

export { SectionHeading };
