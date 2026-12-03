import { formatEventDate } from "@/lib/date";
import { eraText } from "@/lib/era";
import type { Locale } from "@/lib/i18n";
import type { MuseumEvent } from "@/schemas/event";
import type { Dictionary } from "@/server/dictionaries";

/** Museum-label metadata line: date (era-colored) · domains · speculative tag. */
export function EventMeta({ event, lang, dict }: { event: MuseumEvent; lang: Locale; dict: Dictionary }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-label uppercase">
      <time dateTime={event.date} className={`tabular-nums ${eraText[event.kind]}`}>
        {formatEventDate(event.date, lang)}
      </time>
      <span className="text-fg-2">{event.domains.map((d) => dict.domains[d]).join(" · ")}</span>
      {event.kind === "speculative" && <SpeculativeTag label={dict.kind.speculative} />}
    </p>
  );
}

export function SpeculativeTag({ label }: { label: string }) {
  return (
    <span className="rounded-label border border-dashed border-era-future px-2 py-0.5 text-era-future">{label}</span>
  );
}
