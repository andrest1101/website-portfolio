"use client";

import { Waves } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useReducer, useSyncExternalStore } from "react";

import { getReducedMotionQuery, MOTION_EVENT, setMotionPreference } from "@/lib/motion";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

/**
 * Explicit opt-in for the full motion experience. It is shown as a compact
 * status pill and only changes anything on devices whose system preference is
 * reduced motion. Keyboard and screen-reader users get the same control.
 */
export function MotionToggle({
  className,
  showLabel = false,
}: {
  className?: string;
  showLabel?: boolean;
}) {
  const t = useTranslations("Motion");
  const mounted = useMounted();
  const [, forceUpdate] = useReducer((count: number) => count + 1, 0);

  useEffect(() => {
    const media = getReducedMotionQuery();
    const update = () => forceUpdate();

    media?.addEventListener("change", update);
    window.addEventListener(MOTION_EVENT, update);

    return () => {
      media?.removeEventListener("change", update);
      window.removeEventListener(MOTION_EVENT, update);
    };
  }, []);

  const full = mounted && document.documentElement.dataset.motion === "full";
  const label = full ? t("useSystem") : t("enableFull");

  return (
    <button
      type="button"
      onClick={() => setMotionPreference(full ? "system" : "full")}
      aria-label={label}
      aria-pressed={full}
      title={label}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-3 font-mono text-[0.625rem] tracking-[0.08em] text-fg-muted uppercase transition-colors duration-200 hover:border-accent/40 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        full && "border-accent/50 text-fg",
        className,
      )}
    >
      <Waves aria-hidden="true" className="size-3.5" strokeWidth={1.9} />
      {showLabel ? <span>{t("label")}</span> : null}
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full transition-colors duration-200",
          full ? "bg-accent" : "bg-border",
        )}
      />
    </button>
  );
}
