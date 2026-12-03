import { Section } from "@/components/ui/Section";
import { eraDot } from "@/lib/era";
import { format, localize, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/server/dictionaries";
import type { ExhibitionWithKinds } from "@/server/queries/events";

type Props = { exhibitions: ExhibitionWithKinds[]; lang: Locale; dict: Dictionary };

export function ExhibitionsTeaser({ exhibitions, lang, dict }: Props) {
  const t = dict.home.exhibitions;
  return (
    <Section id="exhibitions" index="03" eyebrow={t.eyebrow} title={t.title}>
      <ol className="border-b border-line">
        {exhibitions.map((exhibition, i) => (
          <li
            key={exhibition.slug}
            className="reveal-on-scroll grid gap-4 border-t border-line py-8 lg:grid-cols-12 lg:gap-12 lg:py-10"
          >
            <span className="font-mono text-label tabular-nums text-fg-2 lg:col-span-1 lg:pt-2">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-h3 text-fg-0 lg:col-span-4">{localize(exhibition.title, lang)}</h3>
            <p className="max-w-reading text-fg-1 lg:col-span-5">{localize(exhibition.summary, lang)}</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-label uppercase text-fg-2 lg:col-span-2 lg:flex-col lg:items-start lg:pt-2">
              <span className="flex items-center gap-3">
                <span aria-hidden className="flex gap-1.5">
                  {exhibition.kinds.map((kind, k) => (
                    <span key={k} className={`size-2 rounded-full ${eraDot[kind]}`} />
                  ))}
                </span>
                {format(t.records, { count: exhibition.eventSlugs.length })}
              </span>
              <span>{t.status}</span>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
