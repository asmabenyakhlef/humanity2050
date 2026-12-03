import { z } from "zod";
import { FIRST_YEAR, LAST_YEAR, PRESENT_YEAR } from "@/lib/timeline";
import { LocalizedText, Slug, localizedMaxWords } from "./common";

export const domains = [
  "science", "climate", "technology", "politics", "culture", "health", "economy", "space", "society",
] as const;
export const Domain = z.enum(domains);
export type Domain = z.infer<typeof Domain>;

export const EventKind = z.enum(["historical", "speculative"]);
export type EventKind = z.infer<typeof EventKind>;

export const Source = z.object({
  title: z.string().min(1),
  publisher: z.string().min(1),
  url: z.url(),
  date: z.string().optional(),
  accessed: z.iso.date(),
});

export const Media = z.object({
  src: z.string().min(1),
  alt: LocalizedText,
  credit: z.string().min(1),
  license: z.string().min(1),
});

export const MuseumEvent = z
  .object({
    slug: Slug,
    kind: EventKind,
    status: z.enum(["draft", "verified"]),
    date: z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, "ISO YYYY, YYYY-MM or YYYY-MM-DD"),
    title: localizedMaxWords(8),
    summary: localizedMaxWords(25),
    body: LocalizedText,
    domains: z.array(Domain).min(1),
    regions: z.array(z.string().min(2)).min(1),
    sources: z.array(Source).min(1),
    confidence: z.enum(["established", "disputed"]).optional(),
    basedOn: z.array(Slug).optional(),
    media: z.array(Media).optional(),
  })
  .superRefine((event, ctx) => {
    const year = Number(event.date.slice(0, 4));
    const issue = (message: string) => ctx.addIssue({ code: "custom", message: `${event.slug}: ${message}` });
    if (event.kind === "historical") {
      if (year < FIRST_YEAR || year > PRESENT_YEAR) issue(`historical year must be ${FIRST_YEAR}–${PRESENT_YEAR}`);
      if (event.status === "verified" && event.sources.length < 2) issue("verified historical events need ≥ 2 sources");
      if (event.basedOn) issue("basedOn is only for speculative events");
    } else {
      if (year < PRESENT_YEAR || year > LAST_YEAR) issue(`speculative year must be ${PRESENT_YEAR}–${LAST_YEAR}`);
      if (event.confidence) issue("confidence is only for historical events");
    }
  });
export type MuseumEvent = z.infer<typeof MuseumEvent>;
export type MuseumEventInput = z.input<typeof MuseumEvent>;
