/**
 * Hand-drawn works shown in the /art gallery.
 *
 * Files use a stable `art_NN` scheme; the owner published them without titles,
 * media, or dates, so nothing is invented here. Each entry records the file and
 * its intrinsic size, which keeps the masonry layout stable before images load.
 */
export type Artwork = {
  src: string;
  width: number;
  height: number;
};

export const artworks: Artwork[] = [
  { src: "/images/art/art_01.jpeg", width: 1952, height: 3115 },
  { src: "/images/art/art_02.jpeg", width: 2160, height: 3598 },
  { src: "/images/art/art_03.jpeg", width: 2364, height: 3433 },
  { src: "/images/art/art_04.jpeg", width: 2863, height: 4160 },
  { src: "/images/art/art_05.jpeg", width: 1722, height: 3060 },
  { src: "/images/art/art_06.jpeg", width: 1792, height: 3060 },
  { src: "/images/art/art_07.jpeg", width: 1414, height: 2461 },
  { src: "/images/art/art_08.jpeg", width: 1726, height: 3060 },
  { src: "/images/art/art_09.jpeg", width: 1414, height: 2098 },
  { src: "/images/art/art_10.jpeg", width: 3372, height: 4800 },
  { src: "/images/art/art_11.jpeg", width: 3424, height: 4800 },
  { src: "/images/art/art_12.jpeg", width: 3072, height: 4096 },
  { src: "/images/art/art_13.jpeg", width: 3548, height: 4730 },
  { src: "/images/art/art_14.jpeg", width: 3548, height: 4730 },
];

/**
 * Owner's favourite pieces for the homepage teaser, in display order.
 * Selected by file name so reordering the gallery does not change the picks.
 */
const featuredSources = [
  "/images/art/art_14.jpeg",
  "/images/art/art_02.jpeg",
  "/images/art/art_11.jpeg",
  "/images/art/art_07.jpeg",
];

export const featuredArtworks: Artwork[] = featuredSources.flatMap((source) =>
  artworks.filter((artwork) => artwork.src === source),
);
