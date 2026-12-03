import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArchiveFilters } from "@/components/exhibit/ArchiveFilters";
import { ArchiveRecord } from "@/components/exhibit/ArchiveRecord";
import { SearchForm } from "@/components/exhibit/SearchForm";
import { yearOf } from "@/lib/date";
import { format, isLocale, type Locale } from "@/lib/i18n";
import { Domain, EventKind } from "@/schemas/event";
import { getDictionary, type Dictionary } from "@/server/dictionaries";
import { getArchiveStats, searchEvents } from "@/server/queries/events";

export async function generateMetadata({ params }: PageProps<"/[lang]/archive">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: (await getDictionary(lang)).archive.title };
}

export default async function ArchivePage({ params, searchParams }: PageProps<"/[lang]/archive">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <div className="shell py-16 lg:py-24">
      <header className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        <h1 className="font-display text-h1 font-light text-fg-0 lg:col-span-5">{dict.archive.title}</h1>
        <p className="max-w-reading text-lede text-fg-1 lg:col-span-6 lg:col-start-7 lg:pt-4">{dict.archive.intro}</p>
      </header>
      {/* searchParams is request-time data: stream it inside Suspense (Cache Components). */}
      <Suspense
        fallback={
          <div className="mt-16">
            <SearchForm lang={lang} dict={dict} />
            <p className="mt-10 font-mono text-label uppercase text-fg-2">{dict.archive.loading}</p>
          </div>
        }
      >
        <ArchiveResults searchParams={searchParams} lang={lang} dict={dict} />
      </Suspense>
    </div>
  );
}

type ResultsProps = {
  searchParams: PageProps<"/[lang]/archive">["searchParams"];
  lang: Locale;
  dict: Dictionary;
};

const param = (value: string | string[] | undefined) => (typeof value === "string" ? value.trim() : "");

async function ArchiveResults({ searchParams, lang, dict }: ResultsProps) {
  const raw = await searchParams;
  const query = param(raw.q);
  // Unknown filter values are ignored rather than trusted.
  const kind = EventKind.safeParse(param(raw.era)).data;
  const domain = Domain.safeParse(param(raw.domain)).data;

  const [results, stats] = await Promise.all([searchEvents({ query, kind, domain }, lang), getArchiveStats()]);
  const status = query
    ? format(dict.archive.results, { count: results.length, query })
    : format(dict.archive.count, { count: results.length });

  const years = new Map<number, (typeof results)[number]>();
  for (const event of results) if (!years.has(yearOf(event.date))) years.set(yearOf(event.date), event);

  return (
    <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4 xl:col-span-3">
        <ArchiveFilters
          lang={lang}
          dict={dict}
          active={{ q: query, era: kind, domain }}
          domains={[...stats.domains].sort((a, b) => b[1] - a[1])}
          years={[...years].map(([year, e]) => ({ year, slug: e.slug, kind: e.kind }))}
        />
      </div>
      <div className="lg:col-span-8 xl:col-span-9">
        <p role="status" className="font-mono text-label uppercase text-fg-1">{status}</p>
        {results.length === 0 ? (
          <p className="mt-8 text-lede text-fg-1">{dict.archive.empty}</p>
        ) : (
          <div className="mt-6 flex flex-col gap-4">
            {results.map((event) => (
              <ArchiveRecord key={event.slug} event={event} lang={lang} dict={dict} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
