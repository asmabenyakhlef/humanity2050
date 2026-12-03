import { eraBorder, eraDot, eraText } from "@/lib/era";
import type { Locale } from "@/lib/i18n";
import type { EventKind, MuseumEvent } from "@/schemas/event";
import type { Dictionary } from "@/server/dictionaries";
import { EventCard } from "./EventCard";

type Props = { kind: EventKind; years: [number, MuseumEvent[]][]; lang: Locale; dict: Dictionary };

/** One era of the vertical timeline: solid amber rail for history, dashed cyan for speculation. */
export function TimelineEra({ kind, years, lang, dict }: Props) {
  const era = dict.eras[kind];
  const headingId = `era-${kind}`;
  return (
    <section aria-labelledby={headingId} id={kind} className="scroll-mt-24">
      <header className="mb-10 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id={headingId} className="font-display text-h2 font-light text-fg-0">
          {era.label} <span className={`font-mono text-label tabular-nums ${eraText[kind]}`}>{era.range}</span>
        </h2>
        <p className="font-mono text-label uppercase text-fg-2">{era.note}</p>
      </header>

      {years.length === 0 ? (
        <p className="text-fg-1">{dict.timeline.empty}</p>
      ) : (
        <ol className={`border-l ${eraBorder[kind]}`}>
          {years.map(([year, events]) => (
            <li key={year} id={`y${year}`} className="relative scroll-mt-24 pb-14 pl-6 last:pb-2 sm:pl-10">
              <span aria-hidden className={`absolute -left-1.5 top-3 size-3 rounded-full ${eraDot[kind]}`} />
              <h3 className={`font-display text-h2 font-extralight tabular-nums ${eraText[kind]}`}>{year}</h3>
              <div className="mt-5 grid gap-4 xl:grid-cols-2">
                {events.map((event) => (
                  <EventCard key={event.slug} event={event} lang={lang} dict={dict} heading="h4" />
                ))}
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
