import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { yearOf } from "@/lib/date";
import { eraText } from "@/lib/era";
import { localize, type Locale } from "@/lib/i18n";
import type { MuseumEvent } from "@/schemas/event";
import type { Dictionary } from "@/server/dictionaries";
import { EventMeta } from "./EventMeta";

type EventCardProps = {
  event: MuseumEvent;
  lang: Locale;
  dict: Dictionary;
  /** Heading level that fits the surrounding outline. */
  heading?: "h3" | "h4";
  /** `lead`: large year and title, for a featured slot. */
  size?: "default" | "lead";
  className?: string;
};

/** Glass event card with era marker; the whole card is clickable through the title link. */
export function EventCard({ event, lang, dict, heading: Heading = "h3", size = "default", className = "" }: EventCardProps) {
  const lead = size === "lead";
  return (
    <GlassPanel
      as="article"
      kind={event.kind}
      interactive
      className={`flex flex-col ${lead ? "p-8 lg:p-12" : "p-6 lg:p-8"} ${className}`}
    >
      {lead && (
        <p aria-hidden className={`mb-10 border-b border-line pb-6 font-display text-display font-extralight tabular-nums ${eraText[event.kind]}`}>
          {yearOf(event.date)}
        </p>
      )}
      <EventMeta event={event} lang={lang} dict={dict} />
      <Heading className={`mt-4 font-display text-fg-0 ${lead ? "text-h2 font-light" : "text-h3"}`}>
        <Link
          href={`/${lang}/event/${event.slug}`}
          className="transition-colors after:absolute after:inset-0 after:rounded-panel hover:text-accent"
        >
          {localize(event.title, lang)}
        </Link>
      </Heading>
      <p className={`mt-3 max-w-reading text-fg-1 ${lead ? "text-lede" : ""}`}>{localize(event.summary, lang)}</p>
    </GlassPanel>
  );
}
