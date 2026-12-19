"use client";

import { Pause, Play, SkipForward } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import type { AudioTrack } from "@/types/content";

type PortraitAudioBadgeProps = {
  availability?: string;
  tracks: readonly AudioTrack[];
};

/**
 * Bottom-left portrait badge: a clear availability pill plus a vinyl button
 * that plays owner-provided audio. Audio never autoplays, the disc only spins
 * while playing, and the spin is disabled under reduced motion.
 */
export function PortraitAudioBadge({ availability, tracks }: PortraitAudioBadgeProps) {
  const t = useTranslations("Portrait");
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const track = tracks[index];

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.volume = 0.4;

    return () => {
      audio.pause();
    };
  }, [track]);

  async function togglePlayback() {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  }

  function playNext() {
    const audio = audioRef.current;
    audio?.pause();
    setPlaying(false);
    setIndex((current) => (current + 1) % tracks.length);
  }

  if (!track && !availability) {
    return null;
  }

  const label = playing
    ? t("pause", { title: track?.title ?? "" })
    : t("play", { title: track?.title ?? "" });

  return (
    <div className="absolute bottom-4 left-4 z-20 flex items-end gap-2.5">
      {track ? (
        <div className="flex flex-col items-center gap-1">
          <button
            type="button"
            onClick={togglePlayback}
            aria-pressed={playing}
            aria-label={label}
            title={label}
            className="group relative grid size-16 place-items-center rounded-full border border-border bg-bg/90 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)] backdrop-blur transition-colors duration-200 hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <span
              className={cn(
                "absolute inset-[3px] overflow-hidden rounded-full",
                playing && "vinyl-spin",
              )}
            >
              <Image
                src="/images/music/vinyl.webp"
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
            </span>
            <span className="relative z-10 grid size-7 place-items-center rounded-full bg-accent text-accent-fg shadow-[0_4px_12px_-4px_rgba(0,0,0,0.6)]">
              {playing ? (
                <Pause aria-hidden="true" className="size-3.5" strokeWidth={2.2} />
              ) : (
                <Play aria-hidden="true" className="ml-0.5 size-3.5" strokeWidth={2.2} />
              )}
            </span>
          </button>

          {tracks.length > 1 ? (
            <button
              type="button"
              onClick={playNext}
              aria-label={t("next")}
              title={t("next")}
              className="grid size-11 place-items-center rounded-full border border-border bg-bg/90 text-fg-muted backdrop-blur transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <SkipForward aria-hidden="true" className="size-4" strokeWidth={1.9} />
            </button>
          ) : null}

          <audio
            ref={audioRef}
            src={track.src}
            loop
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="hidden"
          />
        </div>
      ) : null}

      {availability ? (
        <span className="mb-1 inline-flex max-w-[12.5rem] flex-col gap-1 rounded-2xl border border-border bg-bg/90 px-3 py-2 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.5)] backdrop-blur sm:max-w-[15rem]">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.5625rem] tracking-[0.12em] text-fg-muted uppercase">
            <span aria-hidden="true" className="relative flex size-1.5">
              <span className="pulse-dot absolute inline-flex size-1.5 rounded-full bg-accent" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
            {t("openToWork")}
          </span>
          <span className="text-[0.6875rem] leading-snug text-fg">{availability}</span>
        </span>
      ) : null}
    </div>
  );
}
