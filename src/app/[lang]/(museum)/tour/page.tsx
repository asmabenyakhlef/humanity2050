import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { EventCard } from "@/components/exhibit/EventCard";
import { GuidedTour } from "@/components/exhibit/GuidedTour";
import { PresentMarker } from "@/components/exhibit/PresentMarker";
import { isLocale, localize } from "@/lib/i18n";
import { toGuideStep } from "@/lib/tour";
import { getDictionary } from "@/server/dictionaries";
import { getTour } from "@/server/queries/museum";

export async function generateMetadata({ params }: PageProps<"/[lang]/tour">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.tour.title, description: dict.tour.intro };
}

/** The global tour: ten stops across the rooms, 2006 → 2046. Readable as a list; "Start" opens the step-by-step player. */
export default async function TourPage({ params }: PageProps<"/[lang]/tour">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [dict, tour] = await Promise.all([getDictionary(lang), getTour()]);
  const steps = tour.map((stop) => toGuideStep(stop.event, lang, stop.narration, stop.room));
  const provisional = tour.some((stop) => !stop.narration);
  const firstFuture = tour.findIndex((stop) => stop.event.kind === "speculative");

  return (
    <div className="shell py-16 lg:py-24">
      <header className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        <h1 className="font-display text-h1 font-light text-fg-0 lg:col-span-5">{dict.tour.title}</h1>
        <div className="flex flex-col items-start gap-6 lg:col-span-6 lg:col-start-7 lg:pt-4">
          <p className="max-w-reading text-lede text-fg-1">{dict.tour.intro}</p>
          {provisional && <p className="max-w-reading font-mono text-label text-fg-2">{dict.tour.provisional}</p>}
          <GuidedTour steps={steps} labels={dict.tour} lineLabel={dict.tour.narration} speculativeLabel={dict.kind.speculative} />
        </div>
      </header>

      <section aria-labelledby="tour-stops" className="mt-20 lg:mt-28">
        <h2 id="tour-stops" className="font-mono text-label uppercase text-fg-2">{dict.tour.stops}</h2>
        <ol className="mt-8 flex flex-col gap-10">
          {tour.map((stop, i) => (
            <Fragment key={stop.event.slug}>
              {i === firstFuture && i > 0 && (
                <li aria-hidden>
                  <PresentMarker label={dict.timeline.present} note={dict.tour.threshold} className="my-6" />
                </li>
              )}
              <li className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col gap-3 lg:col-span-5">
                  <p className="font-display text-h1 font-extralight tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</p>
                  {stop.room && (
                    <Link
                      href={`/${lang}/exhibitions/${stop.room.slug}`}
                      className="self-start font-mono text-label uppercase text-fg-1 underline decoration-line-strong underline-offset-4 hover:text-accent"
                    >
                      {dict.tour.room} · {localize(stop.room.title, lang)}
                    </Link>
                  )}
                  {/* Until the scenario narration exists, the card below already shows the summary. */}
                  {stop.narration && <p className="max-w-reading text-lede text-fg-1">{localize(stop.narration, lang)}</p>}
                </div>
                <EventCard event={stop.event} lang={lang} dict={dict} className="self-start lg:col-span-7" />
              </li>
            </Fragment>
          ))}
        </ol>
      </section>
    </div>
  );
}
