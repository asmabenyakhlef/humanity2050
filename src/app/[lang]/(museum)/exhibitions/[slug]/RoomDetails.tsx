import Link from "next/link";
import { notFound } from "next/navigation";
import { ExhibitionTypeTag } from "@/components/exhibit/ExhibitionTypeTag";
import { GuidedTour } from "@/components/exhibit/GuidedTour";
import { PresentMarker } from "@/components/exhibit/PresentMarker";
import { TimelineEra } from "@/components/exhibit/TimelineEra";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { groupByYear } from "@/lib/event";
import { isLocale, localize } from "@/lib/i18n";
import { toGuideStep } from "@/lib/tour";
import { getDictionary } from "@/server/dictionaries";
import { getRoom } from "@/server/queries/museum";

/** A room: intro, its events by year (history, the 2026 threshold, speculation), and a guided tour of them. */
export async function RoomDetails({ params }: { params: PageProps<"/[lang]/exhibitions/[slug]">["params"] }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const [dict, found] = await Promise.all([getDictionary(lang), getRoom(slug)]);
  if (!found) notFound();
  const { room, events } = found;
  const history = events.filter((e) => e.kind === "historical");
  const future = events.filter((e) => e.kind === "speculative");
  const stats = [
    { label: dict.home.archive.total, value: room.count, tone: "text-fg-0" },
    { label: dict.home.archive.historical, value: history.length, tone: "text-era-history" },
    { label: dict.home.archive.speculative, value: future.length, tone: "text-era-future" },
  ];

  return (
    <div className="shell py-16 lg:py-24">
      <Link
        href={`/${lang}/exhibitions`}
        className="inline-flex min-h-11 items-center font-mono text-label uppercase text-fg-1 transition-colors hover:text-accent"
      >
        <span aria-hidden>←&nbsp;</span>
        {dict.rooms.all}
      </Link>

      <header className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col items-start gap-5 lg:col-span-7">
          <ExhibitionTypeTag type={room.type} dict={dict} />
          <h1 className="font-display text-h1 font-light text-fg-0">{localize(room.title, lang)}</h1>
          <p className="max-w-reading text-lede text-fg-1">{localize(room.summary, lang)}</p>
        </div>
        <GlassPanel as="aside" className="flex flex-col gap-6 self-start p-6 lg:col-span-4 lg:col-start-9">
          <dl className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse gap-1 border-t border-line pt-3">
                <dt className="font-mono text-label uppercase text-fg-2">{stat.label}</dt>
                <dd className={`font-display text-h2 font-extralight tabular-nums ${stat.tone}`}>{stat.value}</dd>
              </div>
            ))}
          </dl>
          {room.years && (
            <p className="font-mono text-label uppercase text-fg-2">
              {dict.rooms.years} <span className="tabular-nums text-fg-1">{room.years.from}–{room.years.to}</span>
            </p>
          )}
          <GuidedTour
            steps={events.map((event) => toGuideStep(event, lang))}
            labels={dict.tour}
            lineLabel={dict.tour.curator}
            speculativeLabel={dict.kind.speculative}
          />
        </GlassPanel>
      </header>

      <div className="mt-20 lg:mt-28">
        {history.length > 0 && <TimelineEra kind="historical" years={groupByYear(history)} lang={lang} dict={dict} />}
        <PresentMarker label={dict.timeline.present} note={dict.rooms.threshold} />
        {future.length > 0 && <TimelineEra kind="speculative" years={groupByYear(future)} lang={lang} dict={dict} />}
      </div>
    </div>
  );
}
