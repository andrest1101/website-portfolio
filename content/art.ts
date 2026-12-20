/**
 * Hand-drawn works shown in the /art gallery.
 *
 * The owner published these without titles, media, or dates, so nothing is
 * invented here: each entry only records the file and its intrinsic size,
 * which keeps the masonry layout stable before the images load.
 */
export type Artwork = {
  src: string;
  width: number;
  height: number;
};

export const artworks: Artwork[] = [
  { src: "/images/art/IMG-20250616-WA0004.jpg.jpeg", width: 1952, height: 3115 },
  { src: "/images/art/IMG-20250616-WA0006.jpg.jpeg", width: 2160, height: 3598 },
  { src: "/images/art/IMG-20250616-WA0008.jpg.jpeg", width: 2364, height: 3433 },
  { src: "/images/art/IMG-20250616-WA0010.jpg.jpeg", width: 2863, height: 4160 },
  { src: "/images/art/IMG-20250616-WA0015.jpg.jpeg", width: 1722, height: 3060 },
  { src: "/images/art/IMG-20250616-WA0020.jpg.jpeg", width: 1792, height: 3060 },
  { src: "/images/art/IMG-20250616-WA0021.jpg.jpeg", width: 1414, height: 2461 },
  { src: "/images/art/IMG-20250616-WA0022.jpg.jpeg", width: 1726, height: 3060 },
  { src: "/images/art/IMG-20250616-WA0027.jpg.jpeg", width: 1414, height: 2098 },
  {
    src: "/images/art/quality_restoration_20250727223108772.jpg.jpeg",
    width: 3372,
    height: 4800,
  },
  {
    src: "/images/art/quality_restoration_20250819193910102.jpg.jpeg",
    width: 3424,
    height: 4800,
  },
  {
    src: "/images/art/quality_restoration_20251221123703196.jpg.jpeg",
    width: 3072,
    height: 4096,
  },
  { src: "/images/art/retouch_2025102110461710.jpg.jpeg", width: 3548, height: 4730 },
  { src: "/images/art/retouch_2026012819425417.jpg.jpeg", width: 3548, height: 4730 },
];

/**
 * Owner's favourite pieces for the homepage teaser, in display order.
 * Selected by file name so reordering the gallery does not change the picks.
 */
const featuredSources = [
  "/images/art/retouch_2026012819425417.jpg.jpeg",
  "/images/art/IMG-20250616-WA0006.jpg.jpeg",
  "/images/art/quality_restoration_20250819193910102.jpg.jpeg",
  "/images/art/IMG-20250616-WA0021.jpg.jpeg",
];

export const featuredArtworks: Artwork[] = featuredSources.flatMap((source) =>
  artworks.filter((artwork) => artwork.src === source),
);
