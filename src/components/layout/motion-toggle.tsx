"use client";

import { Waves } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useReducer, useSyncExternalStore } from "react";

import {
  getReducedMotionQuery,
  MOTION_EVENT,
  prefersReducedMotion,
  setMotionPreference,
} from "@/lib/motion";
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
 * Motion on/off switch. The default is on (unless the OS asks for reduced
 * motion); an explicit choice is stored and survives language switches.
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

  const reduced = mounted && prefersReducedMotion();
  const label = reduced ? t("enable") : t("disable");

  return (
    <button
      type="button"
      onClick={() => setMotionPreference(reduced ? "full" : "reduced")}
      aria-label={label}
      aria-pressed={!reduced}
      title={label}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-3 font-mono text-[0.625rem] tracking-[0.08em] text-fg-muted uppercase transition-colors duration-200 hover:border-accent/40 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
        !reduced && "border-accent/50 text-fg",
        className,
      )}
    >
      <Waves aria-hidden="true" className="size-3.5" strokeWidth={1.9} />
      {showLabel ? <span>{t("label")}</span> : null}
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full transition-colors duration-200",
          !reduced ? "bg-accent" : "bg-border",
        )}
      />
    </button>
  );
}
