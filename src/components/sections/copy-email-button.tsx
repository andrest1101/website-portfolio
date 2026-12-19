"use client";

import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";

type CopyState = "idle" | "copied" | "error";

export function CopyEmailButton({ email }: { email: string }) {
  const t = useTranslations("CopyEmail");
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
        {state === "copied" ? t("copied") : t("copy")}
      </Button>
      <span role="status" aria-live="polite" className="text-xs text-fg-muted">
        {state === "copied" ? t("copiedStatus") : state === "error" ? t("errorStatus") : ""}
      </span>
    </div>
  );
}
