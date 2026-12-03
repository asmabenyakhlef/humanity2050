import Link from "next/link";
import { notFound } from "next/navigation";
import { EventCover } from "@/components/exhibit/EventCover";
import { EventMeta } from "@/components/exhibit/EventMeta";
import { EventRelations } from "@/components/exhibit/EventRelations";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { yearOf } from "@/lib/date";
import { eraText } from "@/lib/era";
import { showsDraftNote } from "@/lib/event";
import { isLocale, localize } from "@/lib/i18n";
import { getDictionary } from "@/server/dictionaries";
import { getEvent, getEventExhibitions, getRelatedEvents } from "@/server/queries/events";

type Props = Pick<PageProps<"/[lang]/event/[slug]">, "params">;

/** Everything that depends on the slug (URL data), rendered inside the page’s Suspense boundary. */
export async function EventDetails({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const [dict, found] = await Promise.all([getDictionary(lang), getEvent(slug)]);
  if (!found) notFound();
  const { event, previous, next } = found;
  const [related, exhibitions] = await Promise.all([getRelatedEvents(event), getEventExhibitions(event.slug)]);
  const t = dict.event;

  return (
    <article aria-labelledby="event-title" className="shell py-16 lg:py-24">
      <Link
        href={`/${lang}/archive`}
        className="inline-flex min-h-11 items-center font-mono text-label uppercase text-fg-1 transition-colors hover:text-accent"
      >
        <span aria-hidden>←&nbsp;</span>
        {t.back}
      </Link>

      <header className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
        <p aria-hidden className={`min-w-0 font-display text-display font-extralight tabular-nums lg:col-span-4 ${eraText[event.kind]}`}>
          {yearOf(event.date)}
        </p>
        <div className="min-w-0 lg:col-span-8 lg:pt-6">
          <EventMeta event={event} lang={lang} dict={dict} />
          <h1 id="event-title" className="mt-5 max-w-reading font-display text-h1 font-light text-balance wrap-break-word text-fg-0">
            {localize(event.title, lang)}
          </h1>
          <p className="mt-6 max-w-reading text-lede text-fg-1">{localize(event.summary, lang)}</p>
        </div>
      </header>

      <EventCover event={event} lang={lang} dict={dict} className="mt-12 lg:ml-auto lg:w-2/3" />

      {event.kind === "speculative" && (
        <p role="note" className="mt-12 rounded-panel border border-dashed border-era-future bg-era-future-tint px-6 py-4 text-era-future lg:ml-auto lg:w-2/3">
          {t.speculativeNotice}
        </p>
      )}

      <GlassPanel kind={event.kind} className="mt-12 grid gap-10 p-8 *:min-w-0 lg:ml-auto lg:w-2/3 lg:p-12">
        <p className="max-w-reading text-lede text-fg-0">{localize(event.body, lang)}</p>
        <div className="border-t border-line pt-6">
          <h2 className="font-mono text-label uppercase text-fg-2">
            {event.kind === "historical" ? dict.archive.sources : dict.archive.trendSources}
          </h2>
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
          {showsDraftNote(event) && <p className="mt-4 font-mono text-label text-fg-2">{dict.archive.draftNote}</p>}
        </div>
      </GlassPanel>

      <EventRelations lang={lang} dict={dict} {...related} exhibitions={exhibitions} />

      <nav aria-label={`${t.previous} / ${t.next}`} className="mt-16 grid gap-4 sm:grid-cols-2">
        {[
          { item: previous, label: t.previous, align: "" },
          { item: next, label: t.next, align: "sm:col-start-2 sm:text-right" },
        ].map(({ item, label, align }) =>
          item ? (
            <GlassPanel key={label} kind={item.kind} interactive className={align}>
              <Link href={`/${lang}/event/${item.slug}`} rel={label === t.next ? "next" : "prev"} className="block p-6">
                <span className="font-mono text-label uppercase text-fg-2">{label}</span>
                <span className="mt-2 block text-fg-0">
                  <span className={`font-mono tabular-nums ${eraText[item.kind]}`}>{yearOf(item.date)}</span>{" "}
                  {localize(item.title, lang)}
                </span>
              </Link>
            </GlassPanel>
          ) : null,
        )}
      </nav>
    </article>
  );
}
