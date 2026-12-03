import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { archiveHref, type ArchiveParams } from "@/lib/archive";
import { eraDot } from "@/lib/era";
import type { Locale } from "@/lib/i18n";
import type { Domain, EventKind } from "@/schemas/event";
import type { Dictionary } from "@/server/dictionaries";
import { FilterList } from "./FilterList";
import { SearchForm } from "./SearchForm";

type Props = {
  lang: Locale;
  dict: Dictionary;
  active: ArchiveParams;
  domains: [Domain, number][];
  /** First result of each year, for the year rail. */
  years: { year: number; slug: string; kind: EventKind }[];
};

/** Sticky side panel: search, era and category filters, year rail. Plain links: works without JS. */
export function ArchiveFilters({ lang, dict, active, domains, years }: Props) {
  const t = dict.archive;
  const eras: (EventKind | undefined)[] = [undefined, "historical", "speculative"];
  const filtered = Boolean(active.q || active.era || active.domain);

  return (
    <GlassPanel as="aside" className="flex flex-col gap-8 p-6 lg:sticky lg:top-24 lg:max-h-sticky lg:overflow-y-auto">
      <h2 className="sr-only">{t.filters}</h2>
      <SearchForm lang={lang} dict={dict} defaultValue={active.q} id="archive-search" keep={active} />

      <FilterList
        id="filter-era"
        title={t.era}
        items={eras.map((era) => ({
          key: era ?? "all",
          href: archiveHref(lang, { ...active, era }),
          label: era ? dict.kind[era] : t.all,
          current: active.era === era,
          era,
        }))}
      />

      <FilterList
        id="filter-category"
        title={t.category}
        items={[
          { key: "all", href: archiveHref(lang, { ...active, domain: undefined }), label: t.all, current: !active.domain },
          ...domains.map(([domain, count]) => ({
            key: domain,
            href: archiveHref(lang, { ...active, domain }),
            label: dict.domains[domain],
            current: active.domain === domain,
            count,
          })),
        ]}
      />

      {years.length > 0 && (
        <nav aria-labelledby="filter-years">
          <h3 id="filter-years" className="font-mono text-label uppercase text-fg-2">{t.years}</h3>
          <ol className="mt-3 grid grid-cols-4 gap-x-3 border-l border-line pl-3 sm:grid-cols-6 lg:grid-cols-3">
            {years.map(({ year, slug, kind }) => (
              <li key={year}>
                <a
                  href={`#${slug}`}
                  className="flex min-h-10 items-center gap-3 font-mono text-label tabular-nums text-fg-1 transition-colors hover:text-accent"
                >
                  <span aria-hidden className={`size-1.5 rounded-full ${eraDot[kind]}`} />
                  {year}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {filtered && (
        <Link
          href={archiveHref(lang, {})}
          className="inline-flex min-h-11 items-center font-mono text-label uppercase text-accent hover:text-fg-0"
        >
          {t.clear} <span aria-hidden>&nbsp;×</span>
        </Link>
      )}
    </GlassPanel>
  );
}
