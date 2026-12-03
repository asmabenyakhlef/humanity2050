import { formatEventDate, yearOf } from "./date";
import { localize, type Locale } from "./i18n";
import type { EventKind, MuseumEvent } from "@/schemas/event";

/** One step of a guided tour, localized and serializable for the client tour player. */
export type GuideStep = {
  slug: string;
  href: string;
  year: number;
  date: string;
  dateLabel: string;
  kind: EventKind;
  title: string;
  /** Curator line (room tour: the event summary) or the traveler's narration (global tour). */
  line: string;
  room?: { title: string; href: string };
};

export function toGuideStep(
  event: MuseumEvent,
  lang: Locale,
  line?: { fr: string; en: string } | null,
  room?: { slug: string; title: { fr: string; en: string } } | null,
): GuideStep {
  return {
    slug: event.slug,
    href: `/${lang}/event/${event.slug}`,
    year: yearOf(event.date),
    date: event.date,
    dateLabel: formatEventDate(event.date, lang),
    kind: event.kind,
    title: localize(event.title, lang),
    line: localize(line ?? event.summary, lang),
    ...(room ? { room: { title: localize(room.title, lang), href: `/${lang}/exhibitions/${room.slug}` } } : {}),
  };
}
