import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Section } from "@/components/ui/Section";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/server/dictionaries";

type Props = { stats: { total: number; historical: number; speculative: number }; lang: Locale; dict: Dictionary };

export function ArchiveEntry({ stats, lang, dict }: Props) {
  const t = dict.home.archive;
  const figures = [
    { value: stats.total, label: t.total, tone: "text-fg-0" },
    { value: stats.historical, label: t.historical, tone: "text-era-history" },
    { value: stats.speculative, label: t.speculative, tone: "text-era-future" },
  ];

  return (
    <Section id="archive" index="04" eyebrow={t.eyebrow} title={t.title}>
      <GlassPanel className="grid gap-12 p-8 lg:grid-cols-12 lg:gap-12 lg:p-12">
        <div className="flex flex-col items-start gap-8 lg:col-span-6">
          <p className="max-w-reading text-lede text-fg-1">{t.text}</p>
          <Link
            href={`/${lang}/archive`}
            className="inline-flex min-h-12 items-center gap-3 rounded-label border border-accent bg-accent-tint px-6 font-mono text-label uppercase text-accent transition-colors hover:bg-accent hover:text-bg-0"
          >
            {t.cta} <span aria-hidden>→</span>
          </Link>
        </div>
        <dl className="grid grid-cols-3 gap-6 self-start lg:col-span-5 lg:col-start-8">
          {figures.map((figure) => (
            <div key={figure.label} className="flex flex-col-reverse gap-1 border-t border-line pt-4">
              <dt className="font-mono text-label uppercase text-fg-2">{figure.label}</dt>
              <dd className={`font-display text-h1 font-extralight tabular-nums ${figure.tone}`}>{figure.value}</dd>
            </div>
          ))}
        </dl>
      </GlassPanel>
    </Section>
  );
}
