"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

type CopyState = "idle" | "copied" | "error";

export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<CopyState>("idle");

  async function handleCopy() {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard API unavailable");
      }

      await navigator.clipboard.writeText(email);
      setState("copied");
      window.setTimeout(() => setState("idle"), 2500);
    } catch {
      setState("error");
    }
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={handleCopy}
        className="rounded-full"
        data-magnetic=""
        data-magnetic-strength="0.16"
      >
        {state === "copied" ? (
          <Check aria-hidden="true" strokeWidth={1.9} />
        ) : (
          <Copy aria-hidden="true" strokeWidth={1.9} />
        )}
        {state === "copied" ? "Copied" : "Copy email"}
      </Button>
      <span role="status" aria-live="polite" className="text-xs text-fg-muted">
        {state === "copied"
          ? "Email address copied to clipboard."
          : state === "error"
            ? "Could not copy automatically. Please select the address instead."
            : ""}
      </span>
    </div>
  );
}
