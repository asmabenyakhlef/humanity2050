import { localize, type Locale } from "@/lib/i18n";
import type { MuseumEvent } from "@/schemas/event";
import type { Dictionary } from "@/server/dictionaries";
import { EventMeta } from "./EventMeta";

/** Full archive entry: label, text and sources. Anchored by slug for /archive#slug links. */
export function ArchiveRecord({ event, lang, dict }: { event: MuseumEvent; lang: Locale; dict: Dictionary }) {
  const headingId = `${event.slug}-title`;
  return (
    <article id={event.slug} aria-labelledby={headingId} className="scroll-mt-20 grid gap-6 border-t border-line py-12 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-3">
        <EventMeta event={event} lang={lang} dict={dict} />
        {event.status === "draft" && <p className="mt-3 font-mono text-label text-fg-2">{dict.archive.draftNote}</p>}
      </div>
      <div className="max-w-reading lg:col-span-7">
        <h2 id={headingId} className="font-display text-h3 text-fg-0">{localize(event.title, lang)}</h2>
        <p className="mt-4 text-lede text-fg-1">{localize(event.summary, lang)}</p>
        <p className="mt-6 text-fg-1">{localize(event.body, lang)}</p>
        <h3 className="mt-8 font-mono text-label uppercase text-fg-2">
          {event.kind === "historical" ? dict.archive.sources : dict.archive.trendSources}
        </h3>
        <ul className="mt-3 flex flex-col gap-2 text-sm">
          {event.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                rel="noopener noreferrer"
                target="_blank"
                className="text-fg-1 underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg-0 hover:decoration-signal"
              >
                {source.publisher} — {source.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
