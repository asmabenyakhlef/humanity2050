import { z } from "zod";
import { LocalizedText, Slug } from "./common";

/** One stop of the global guided tour: an event, the room it is visited in, and the traveler's narration. */
export const TourStop = z.object({
  event: Slug,
  room: Slug,
  /** Narration from the official scenario. Until it is provided, the event summary is shown instead. */
  narration: LocalizedText.optional(),
});
export type TourStop = z.infer<typeof TourStop>;

/** The global tour: ten stops, 2006 → 2046, ending on 2046 (order checked against event dates in seedData). */
export const Tour = z.array(TourStop).length(10);
export type TourInput = z.input<typeof Tour>;
