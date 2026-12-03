import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Section } from "@/components/ui/Section";
import { eraDot } from "@/lib/era";
import { format, localize, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/server/dictionaries";
import type { ExhibitionWithKinds } from "@/server/queries/events";
import { ExhibitionTypeTag } from "./ExhibitionTypeTag";

type Props = { exhibitions: ExhibitionWithKinds[]; lang: Locale; dict: Dictionary };

export function ExhibitionsTeaser({ exhibitions, lang, dict }: Props) {
  const t = dict.home.exhibitions;
  return (
    <Section id="exhibitions" index="03" eyebrow={t.eyebrow} title={t.title}>
      <ol className="flex flex-col gap-3">
        {exhibitions.map((exhibition, i) => (
          <GlassPanel
            key={exhibition.slug}
            as="li"
            interactive
            className="reveal-on-scroll grid gap-4 p-6 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-8"
          >
            <span className="font-mono text-label tabular-nums text-violet lg:col-span-1 lg:pt-1.5">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-h3 text-fg-0 lg:col-span-4">
              <Link
                href={`/${lang}/exhibitions/${exhibition.slug}`}
                className="transition-colors after:absolute after:inset-0 after:rounded-panel hover:text-accent"
              >
                {localize(exhibition.title, lang)}
              </Link>
            </h3>
            <p className="max-w-reading text-fg-1 lg:col-span-5">{localize(exhibition.summary, lang)}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-label uppercase text-fg-2 lg:col-span-2 lg:flex-col lg:items-start lg:pt-1.5">
              <span className="flex items-center gap-3">
                <span aria-hidden className="flex gap-1.5">
                  {exhibition.kinds.map((kind, k) => (
                    <span key={k} className={`size-2 rounded-full ${eraDot[kind]}`} />
                  ))}
                </span>
                {format(t.records, { count: exhibition.eventSlugs.length })}
              </span>
              <ExhibitionTypeTag type={exhibition.type} dict={dict} />
              <span>{t.status}</span>
            </div>
          </GlassPanel>
        ))}
      </ol>
      <Link
        href={`/${lang}/exhibitions`}
        className="mt-10 inline-flex min-h-12 items-center gap-3 rounded-label border border-accent bg-accent-tint px-6 font-mono text-label uppercase text-accent transition-colors hover:bg-accent hover:text-bg-0"
      >
        {dict.rooms.all} <span aria-hidden>→</span>
      </Link>
    </Section>
  );
}
