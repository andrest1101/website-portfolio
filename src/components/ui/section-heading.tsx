import * as React from "react";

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
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <div className="flex items-center gap-3">
        <span className="eyebrow text-accent-strong">{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-border" />
        <span className="eyebrow">{eyebrow}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
      </div>
      <h2 id={titleId} className="type-h2 mt-5">
        {title}
      </h2>
      {description ? <p className="type-lead measure mt-4">{description}</p> : null}
    </div>
  );
}

export { SectionHeading };
