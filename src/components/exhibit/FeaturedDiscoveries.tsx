import { Section } from "@/components/ui/Section";
import type { Locale } from "@/lib/i18n";
import type { MuseumEvent } from "@/schemas/event";
import type { Dictionary } from "@/server/dictionaries";
import { EventCard } from "./EventCard";

type Props = { events: MuseumEvent[]; lang: Locale; dict: Dictionary };

export function FeaturedDiscoveries({ events, lang, dict }: Props) {
  const [lead, ...rest] = events;
  if (!lead) return null;
  const t = dict.home.discoveries;

  return (
    <Section id="discoveries" index="02" eyebrow={t.eyebrow} title={t.title}>
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
        <EventCard event={lead} lang={lang} dict={dict} size="lead" className="reveal-on-scroll lg:col-span-7" />
        <div className="flex flex-col gap-4 lg:col-span-5 lg:gap-6">
          {rest.map((event) => (
            <EventCard key={event.slug} event={event} lang={lang} dict={dict} className="reveal-on-scroll flex-1" />
          ))}
        </div>
      </div>
    </Section>
  );
}
