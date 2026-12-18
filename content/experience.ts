import type { Experience } from "@/types/content";

/**
 * Verified experience entries from CONTENT.md.
 *
 * Period, role, and organization are intentionally omitted until confirmed.
 * The PKM-KC entry is a collaborative student project, not an individual claim.
 */
export const experience: Experience[] = [
  {
    title: "PKM-KC — AGV Penarik Troli Berbasis QR Code",
    type: "collaborative-project",
    description:
      "A collaborative project involving an Automated Guided Vehicle designed to transport carts using QR Code-based navigation inside campus buildings. The project aims to support practical transportation tasks in indoor environments.",
  },
];
