import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArchiveRecord } from "@/components/exhibit/ArchiveRecord";
import { SearchForm } from "@/components/exhibit/SearchForm";
import { format, isLocale, type Locale } from "@/lib/i18n";
import { getDictionary, type Dictionary } from "@/server/dictionaries";
import { searchEvents } from "@/server/queries/events";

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
        <h1 className="font-display text-h1 text-fg-0 lg:col-span-5">{dict.archive.title}</h1>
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

async function ArchiveResults({ searchParams, lang, dict }: ResultsProps) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const results = await searchEvents(query, lang);
  const status = query
    ? format(dict.archive.results, { count: results.length, query })
    : format(dict.archive.count, { count: results.length });

  return (
    <div className="mt-16">
      <SearchForm lang={lang} dict={dict} defaultValue={query} />
      <p role="status" className="mt-10 font-mono text-label uppercase text-fg-1">{status}</p>
      {results.length === 0 ? (
        <p className="mt-8 text-lede text-fg-1">{dict.archive.empty}</p>
      ) : (
        <div className="mt-6">
          {results.map((event) => (
            <ArchiveRecord key={event.slug} event={event} lang={lang} dict={dict} />
          ))}
        </div>
      )}
    </div>
  );
}
