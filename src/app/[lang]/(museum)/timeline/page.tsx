import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FilterList } from "@/components/exhibit/FilterList";
import { PresentMarker } from "@/components/exhibit/PresentMarker";
import { TimelineEra } from "@/components/exhibit/TimelineEra";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { groupByYear } from "@/lib/event";
import { format, isLocale, type Locale } from "@/lib/i18n";
import { Domain, type EventKind, type MuseumEvent } from "@/schemas/event";
import { getDictionary, type Dictionary } from "@/server/dictionaries";
import { getArchiveStats, searchEvents } from "@/server/queries/events";

export async function generateMetadata({ params }: PageProps<"/[lang]/timeline">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.timeline.title, description: dict.timeline.intro };
}

export default async function TimelinePage({ params, searchParams }: PageProps<"/[lang]/timeline">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <div className="shell py-16 lg:py-24">
      <header className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        <h1 className="font-display text-h1 font-light text-fg-0 lg:col-span-5">{dict.timeline.title}</h1>
        <p className="max-w-reading text-lede text-fg-1 lg:col-span-6 lg:col-start-7 lg:pt-4">{dict.timeline.intro}</p>
      </header>
      {/* The category filter reads searchParams (request-time): stream it inside Suspense. */}
      <Suspense fallback={<p className="mt-16 font-mono text-label uppercase text-fg-2">{dict.timeline.loading}</p>}>
        <TimelineBody searchParams={searchParams} lang={lang} dict={dict} />
      </Suspense>
    </div>
  );
}

type BodyProps = { searchParams: PageProps<"/[lang]/timeline">["searchParams"]; lang: Locale; dict: Dictionary };

const byYear = (events: MuseumEvent[], kind: EventKind) => groupByYear(events.filter((e) => e.kind === kind));

async function TimelineBody({ searchParams, lang, dict }: BodyProps) {
  const { domain: raw } = await searchParams;
  const domain = Domain.safeParse(typeof raw === "string" ? raw : "").data;
  const [events, stats] = await Promise.all([searchEvents({ query: "", domain }, lang), getArchiveStats()]);
  const href = (d?: Domain) => `/${lang}/timeline${d ? `?domain=${d}` : ""}`;

  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4 xl:col-span-3">
        <GlassPanel as="aside" className="flex flex-col gap-6 p-6 lg:sticky lg:top-24 lg:max-h-sticky lg:overflow-y-auto">
          <h2 className="sr-only">{dict.archive.filters}</h2>
          <p role="status" className="font-mono text-label uppercase text-fg-1">
            {format(dict.timeline.count, { count: events.length })}
          </p>
          <FilterList
            id="timeline-category"
            title={dict.archive.category}
            items={[
              { key: "all", href: href(), label: dict.archive.all, current: !domain, count: stats.total },
              ...[...stats.domains]
                .sort((a, b) => b[1] - a[1])
                .map(([d, count]) => ({ key: d, href: href(d), label: dict.domains[d], current: domain === d, count })),
            ]}
          />
        </GlassPanel>
      </div>

      <div className="lg:col-span-8 xl:col-span-9">
        <TimelineEra kind="historical" years={byYear(events, "historical")} lang={lang} dict={dict} />
        <PresentMarker label={dict.timeline.present} note={dict.timeline.presentNote} />
        <TimelineEra kind="speculative" years={byYear(events, "speculative")} lang={lang} dict={dict} />
      </div>
    </div>
  );
}
