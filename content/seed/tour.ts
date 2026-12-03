/**
 * The global guided tour (/[lang]/tour): ten stops across the rooms, 2006 → 2046.
 * PROVISIONAL: stops chosen to cover every permanent room and both eras. Add each stop's
 * `narration: { fr, en }` from the official scenario; without it the event summary is shown.
 */
import type { TourInput } from "@/schemas/tour";

export const tourStops: TourInput = [
  { event: "2006-induced-pluripotent-stem-cells", room: "rewriting-medicine" },
  { event: "2008-lehman-brothers-bankruptcy", room: "how-we-live-together" },
  { event: "2015-paris-agreement", room: "a-planet-under-pressure" },
  { event: "2019-first-black-hole-image", room: "exploring-the-cosmos" },
  { event: "2022-chatgpt-public-release", room: "machines-that-learn" },
  { event: "2025-first-year-above-1-5c", room: "a-planet-under-pressure" },
  { event: "2032-solar-largest-power-source", room: "energy-and-mobility" },
  { event: "2037-care-robots-at-home", room: "robots-among-us" },
  { event: "2041-first-crewed-mars-landing", room: "exploring-the-cosmos" },
  { event: "2046-assembly-for-future-generations", room: "how-we-live-together" },
];
