import { z } from "zod";
import { Slug, localizedMaxWords } from "./common";

export const Exhibition = z.object({
  slug: Slug,
  title: localizedMaxWords(8),
  summary: localizedMaxWords(30),
  eventSlugs: z.array(Slug).min(1),
  status: z.enum(["planned", "open"]),
});
export type Exhibition = z.infer<typeof Exhibition>;
export type ExhibitionInput = z.input<typeof Exhibition>;
