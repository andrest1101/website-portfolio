import type { AudioTrack } from "@/types/content";

/**
 * Tracks available to the hero vinyl player.
 *
 * Only add audio you have the rights to distribute. The title currently comes
 * from the supplied filename; add the artist once it is confirmed.
 */
export const audioTracks: AudioTrack[] = [
  {
    src: "/audio/all-i-ask.mp3",
    title: "All I Ask",
  },
  {
    src: "/audio/all-too-well.mp3",
    title: "All Too Well",
    artist: "Taylor Swift",
    // The supplied master is ~8 dB quieter than All I Ask; 2.5x lifts it to
    // roughly the same perceived level without clipping.
    gain: 2.5,
  },
];
