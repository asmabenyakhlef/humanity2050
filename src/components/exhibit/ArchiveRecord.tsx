import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { showsDraftNote } from "@/lib/event";
import { localize, type Locale } from "@/lib/i18n";
import type { MuseumEvent } from "@/schemas/event";
import type { Dictionary } from "@/server/dictionaries";
import { EventMeta } from "./EventMeta";

/** Archive entry as a glass panel: label, summary, sources. Anchored by slug for the year rail. */
export function ArchiveRecord({ event, lang, dict }: { event: MuseumEvent; lang: Locale; dict: Dictionary }) {
  const headingId = `${event.slug}-title`;
  return (
    <GlassPanel
      as="article"
      kind={event.kind}
      interactive
      id={event.slug}
      labelledBy={headingId}
      className="scroll-mt-24 p-6 lg:p-8"
    >
      <div className="grid gap-6 lg:grid-cols-9 lg:gap-8">
        <div className="lg:col-span-3">
          <EventMeta event={event} lang={lang} dict={dict} />
          {showsDraftNote(event) && <p className="mt-3 font-mono text-label text-fg-2">{dict.archive.draftNote}</p>}
        </div>
        <div className="max-w-reading lg:col-span-6">
          <h2 id={headingId} className="font-display text-h3 text-fg-0">
            <Link href={`/${lang}/event/${event.slug}`} className="transition-colors hover:text-accent">
              {localize(event.title, lang)}
            </Link>
          </h2>
          <p className="mt-4 text-fg-1">{localize(event.summary, lang)}</p>
          <h3 className="mt-6 font-mono text-label uppercase text-fg-2">
            {event.kind === "historical" ? dict.archive.sources : dict.archive.trendSources}
          </h3>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            {event.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-fg-1 underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {source.publisher} — {source.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </GlassPanel>
  );
}
