/**
 * Design works shown in the homepage design teaser and the /design gallery.
 *
 * Files live under `public/images/design/<category>/`. The owner published
 * them as screenshots without titles, dates, or individual descriptions, so
 * nothing is invented here: each entry records the file, its intrinsic size
 * (keeping the masonry layout stable), and its category.
 */
export type DesignCategory = "solidworks" | "autocad" | "figma" | "poster";

export type DesignWork = {
  src: string;
  width: number;
  height: number;
  category: DesignCategory;
};

/**
 * Category display order. The gallery only shows filters for categories that
 * currently have at least one work, so empty planned categories stay hidden.
 */
export const designCategories: readonly DesignCategory[] = [
  "solidworks",
  "autocad",
  "figma",
  "poster",
];

export const designWorks: DesignWork[] = [
  {
    src: "/images/design/solidworks/design_1.png",
    width: 1365,
    height: 747,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_2.png",
    width: 651,
    height: 741,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_3.png",
    width: 1056,
    height: 737,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_4.png",
    width: 720,
    height: 773,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_5.png",
    width: 1045,
    height: 610,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_6.png",
    width: 1068,
    height: 712,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_7.png",
    width: 737,
    height: 766,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_8A.png",
    width: 1152,
    height: 772,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_8B.png",
    width: 911,
    height: 793,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_8C.png",
    width: 807,
    height: 690,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_8D.png",
    width: 868,
    height: 832,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/design_8E.png",
    width: 997,
    height: 592,
    category: "solidworks",
  },
  {
    src: "/images/design/solidworks/assembly_8A_to_8E.png",
    width: 1085,
    height: 802,
    category: "solidworks",
  },
  {
    src: "/images/design/autocad/design_1.png",
    width: 1058,
    height: 702,
    category: "autocad",
  },
  {
    src: "/images/design/autocad/design_2.png",
    width: 691,
    height: 682,
    category: "autocad",
  },
  {
    src: "/images/design/autocad/design_3.png",
    width: 596,
    height: 686,
    category: "autocad",
  },
  {
    src: "/images/design/autocad/design_4.png",
    width: 877,
    height: 666,
    category: "autocad",
  },
  {
    src: "/images/design/autocad/design_5.png",
    width: 701,
    height: 692,
    category: "autocad",
  },
  {
    src: "/images/design/autocad/design_6.png",
    width: 958,
    height: 671,
    category: "autocad",
  },
];

/**
 * Representative picks for the homepage teaser, in display order. Selected by
 * file path so reordering the gallery does not change the picks.
 */
const featuredSources = [
  "/images/design/solidworks/assembly_8A_to_8E.png",
  "/images/design/solidworks/design_3.png",
  "/images/design/autocad/design_1.png",
  "/images/design/autocad/design_6.png",
];

export const featuredDesignWorks: DesignWork[] = featuredSources.flatMap((source) =>
  designWorks.filter((work) => work.src === source),
);
