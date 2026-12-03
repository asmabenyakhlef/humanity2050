import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Section } from "@/components/ui/Section";
import { yearFraction, yearOf } from "@/lib/date";
import { eraDot, eraText } from "@/lib/era";
import { localize, type Locale } from "@/lib/i18n";
import { FIRST_YEAR, LAST_YEAR, PRESENT_YEAR } from "@/lib/timeline";
import type { MuseumEvent } from "@/schemas/event";
import type { Dictionary } from "@/server/dictionaries";
import { EraLegend } from "./EraLegend";

const pct = (year: number) => `${((year - FIRST_YEAR) / (LAST_YEAR - FIRST_YEAR)) * 100}%`;
const TICKS = [2006, 2016, 2026, 2036, 2046];

type Props = { events: MuseumEvent[]; lang: Locale; dict: Dictionary };

export function TimelinePreview({ events, lang, dict }: Props) {
  const t = dict.home.timeline;
  return (
    <Section id="timeline" index="01" eyebrow={t.eyebrow} title={t.title}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <p className="max-w-reading text-lede text-fg-1 lg:col-span-6 lg:col-start-4">{t.intro}</p>
        <div className="lg:col-span-3">
          <EraLegend dict={dict} />
        </div>
      </div>

      {/* Visual axis; the same events are listed below as accessible links. */}
      <div aria-hidden className="relative mt-16 h-24">
        <div className="absolute inset-x-0 top-1/2 flex">
          <span className="h-px bg-era-history" style={{ width: pct(PRESENT_YEAR) }} />
          <span className="flex-1 border-t border-dashed border-era-future" />
        </div>
        <span className="absolute top-0 bottom-7 w-px bg-violet" style={{ left: pct(PRESENT_YEAR) }}>
          <span className="absolute -top-6 -translate-x-1/2 font-mono text-label uppercase text-violet">{t.present}</span>
        </span>
        {events.map((event) => (
          <span
            key={event.slug}
            className={`absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${eraDot[event.kind]}`}
            style={{ left: pct(yearFraction(event.date)) }}
          />
        ))}
        {TICKS.map((year, i) => (
          <span
            key={year}
            className={`absolute bottom-0 font-mono text-label tabular-nums text-fg-2 ${
              i === 0 ? "" : i === TICKS.length - 1 ? "-translate-x-full" : "-translate-x-1/2"
            }`}
            style={{ left: pct(year) }}
          >
            {year}
          </span>
        ))}
      </div>

      <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <GlassPanel key={event.slug} as="li" kind={event.kind} interactive>
            <Link href={`/${lang}/event/${event.slug}`} className="flex min-h-11 items-baseline gap-4 py-4 pl-5 pr-4">
              <span className={`font-mono text-label tabular-nums ${eraText[event.kind]}`}>{yearOf(event.date)}</span>
              <span className="text-fg-1">
                {localize(event.title, lang)}
                {event.kind === "speculative" && <span className="sr-only"> ({dict.kind.speculative})</span>}
              </span>
            </Link>
          </GlassPanel>
        ))}
      </ol>

      <Link
        href={`/${lang}/timeline`}
        className="mt-10 inline-flex min-h-12 items-center gap-3 rounded-label border border-accent bg-accent-tint px-6 font-mono text-label uppercase text-accent transition-colors hover:bg-accent hover:text-bg-0"
      >
        {t.cta} <span aria-hidden>→</span>
      </Link>
    </Section>
  );
}
