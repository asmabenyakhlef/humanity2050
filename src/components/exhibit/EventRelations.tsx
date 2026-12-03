import Link from "next/link";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { localize, type Locale } from "@/lib/i18n";
import type { MuseumEvent } from "@/schemas/event";
import type { Exhibition } from "@/schemas/exhibition";
import type { Dictionary } from "@/server/dictionaries";
import { EventCard } from "./EventCard";
import { ExhibitionTypeTag } from "./ExhibitionTypeTag";

type Props = {
  lang: Locale;
  dict: Dictionary;
  basedOn: MuseumEvent[];
  inspired: MuseumEvent[];
  exhibitions: Exhibition[];
};

const headingClass = "font-mono text-label uppercase text-fg-2";

/** Event page footer: the real events behind a scenario (or the scenarios a fact inspired), and its exhibitions. */
export function EventRelations({ lang, dict, basedOn, inspired, exhibitions }: Props) {
  const t = dict.event;
  const groups = [
    { id: "based-on", title: t.basedOn, events: basedOn },
    { id: "inspired", title: t.inspired, events: inspired },
  ].filter((group) => group.events.length > 0);

  return (
    <div className="mt-20 flex flex-col gap-16 border-t border-line pt-16">
      {groups.map((group) => (
        <section key={group.id} aria-labelledby={group.id}>
          <h2 id={group.id} className={headingClass}>{group.title}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {group.events.map((event) => (
              <EventCard key={event.slug} event={event} lang={lang} dict={dict} />
            ))}
          </div>
        </section>
      ))}

      {exhibitions.length > 0 && (
        <section aria-labelledby="exhibitions">
          <h2 id="exhibitions" className={headingClass}>{t.exhibitions}</h2>
          <ul className="mt-6 grid gap-4 lg:grid-cols-2">
            {exhibitions.map((exhibition) => (
              <GlassPanel key={exhibition.slug} as="li" interactive className="flex flex-col gap-3 p-6">
                <ExhibitionTypeTag type={exhibition.type} dict={dict} />
                <h3 className="font-display text-h3 text-fg-0">
                  <Link
                    href={`/${lang}/exhibitions/${exhibition.slug}`}
                    className="transition-colors after:absolute after:inset-0 after:rounded-panel hover:text-accent"
                  >
                    {localize(exhibition.title, lang)}
                  </Link>
                </h3>
                <p className="text-sm text-fg-1">{localize(exhibition.summary, lang)}</p>
              </GlassPanel>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
