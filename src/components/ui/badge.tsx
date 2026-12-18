import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] leading-none tracking-[0.06em] whitespace-nowrap uppercase",
  {
    variants: {
      variant: {
        default: "border-transparent bg-surface-2 text-fg-muted",
        outline: "border-border bg-transparent text-fg-muted",
        accent: "border-accent/25 bg-accent/10 text-accent-strong",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
