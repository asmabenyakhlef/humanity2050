import { z } from "zod";

/** Text that must exist in every supported locale. */
export const LocalizedText = z.object({ fr: z.string().min(1), en: z.string().min(1) });
export type LocalizedText = z.infer<typeof LocalizedText>;

/** LocalizedText with a per-locale word limit (museum-label rules). */
export const localizedMaxWords = (max: number) =>
  LocalizedText.refine(
    (text) => Object.values(text).every((value) => value.trim().split(/\s+/).length <= max),
    { message: `Must be at most ${max} words in each locale` },
  );

export const Slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "kebab-case slug");
