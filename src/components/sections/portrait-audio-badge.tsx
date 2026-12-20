"use client";

import { Pause, Play, SkipForward } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import type { AudioTrack } from "@/types/content";

type PortraitAudioBadgeProps = {
  tracks: readonly AudioTrack[];
};

const MASTER_VOLUME = 0.4;

function volumeFor(track: AudioTrack | undefined): number {
  return Math.min(1, MASTER_VOLUME * (track?.gain ?? 1));
}

/**
 * Vinyl play/pause control that sits on the portrait corner. Audio never
 * autoplays, the disc only spins while playing, and the spin is disabled under
 * reduced motion.
 */
export function PortraitAudioBadge({ tracks }: PortraitAudioBadgeProps) {
  const t = useTranslations("Portrait");
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const track = tracks[index];

  // The source is managed imperatively so playback always starts inside the
  // click handler; stricter autoplay policies reject play() from effects.
  useEffect(() => {
    const audio = audioRef.current;
    const first = tracks[0];

    if (!audio || !first) {
      return;
    }

    audio.src = first.src;
    audio.volume = volumeFor(first);

    return () => {
      audio.pause();
    };
  }, [tracks]);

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
    const next = tracks[(index + 1) % tracks.length];

    if (!audio || !next) {
      return;
    }

    // Always start the next track: skipping while paused otherwise looks
    // like the button does nothing.
    audio.src = next.src;
    audio.volume = volumeFor(next);
    setIndex((current) => (current + 1) % tracks.length);
    void audio.play().catch(() => setPlaying(false));
  }

  if (!track) {
    return null;
  }

  const label = playing ? t("pause", { title: track.title }) : t("play", { title: track.title });

  return (
    <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex items-end justify-between gap-2">
      <button
        type="button"
        onClick={togglePlayback}
        aria-pressed={playing}
        aria-label={label}
        title={label}
        className="group pointer-events-auto relative grid size-16 place-items-center rounded-full border border-border bg-bg/90 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)] backdrop-blur transition-colors duration-200 hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <span
          className={cn(
            "absolute inset-[3px] overflow-hidden rounded-full",
            playing && "vinyl-spin",
          )}
        >
          <Image src="/images/music/vinyl.webp" alt="" fill sizes="64px" className="object-cover" />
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
          className="pointer-events-auto grid size-11 place-items-center rounded-full border border-border bg-bg/90 text-fg-muted backdrop-blur transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <SkipForward aria-hidden="true" className="size-4" strokeWidth={1.9} />
        </button>
      ) : null}

      <audio
        ref={audioRef}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="hidden"
      />
    </div>
  );
}
