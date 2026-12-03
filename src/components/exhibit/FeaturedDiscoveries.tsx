import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { yearOf } from "@/lib/date";
import { eraText } from "@/lib/era";
import { localize, type Locale } from "@/lib/i18n";
import type { MuseumEvent } from "@/schemas/event";
import type { Dictionary } from "@/server/dictionaries";
import { EventMeta } from "./EventMeta";

type Props = { events: MuseumEvent[]; lang: Locale; dict: Dictionary };

export function FeaturedDiscoveries({ events, lang, dict }: Props) {
  const [lead, ...rest] = events;
  if (!lead) return null;
  const t = dict.home.discoveries;

  return (
    <Section id="discoveries" index="02" eyebrow={t.eyebrow} title={t.title}>
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
        <article className="reveal-on-scroll lg:col-span-7">
          <p aria-hidden className={`font-display text-display tabular-nums opacity-80 ${eraText[lead.kind]}`}>
            {yearOf(lead.date)}
          </p>
          <div className="mt-8 border-t border-line pt-6">
            <EventMeta event={lead} lang={lang} dict={dict} />
            <h3 className="mt-4 font-display text-h2 text-fg-0">
              <Link href={`/${lang}/archive#${lead.slug}`} className="hover:underline hover:underline-offset-8">
                {localize(lead.title, lang)}
              </Link>
            </h3>
            <p className="mt-4 max-w-reading text-lede text-fg-1">{localize(lead.summary, lang)}</p>
          </div>
        </article>

        <div className="flex flex-col gap-12 lg:col-span-5 lg:pt-6">
          {rest.map((event) => (
            <article key={event.slug} className="reveal-on-scroll border-t border-line pt-6">
              <EventMeta event={event} lang={lang} dict={dict} />
              <h3 className="mt-4 font-display text-h3 text-fg-0">
                <Link href={`/${lang}/archive#${event.slug}`} className="hover:underline hover:underline-offset-6">
                  {localize(event.title, lang)}
                </Link>
              </h3>
              <p className="mt-3 text-fg-1">{localize(event.summary, lang)}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
