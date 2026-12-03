import { notFound } from "next/navigation";
import { ArchiveEntry } from "@/components/exhibit/ArchiveEntry";
import { ExhibitionsTeaser } from "@/components/exhibit/ExhibitionsTeaser";
import { FeaturedDiscoveries } from "@/components/exhibit/FeaturedDiscoveries";
import { Hero } from "@/components/exhibit/Hero";
import { TimelinePreview } from "@/components/exhibit/TimelinePreview";
import { isLocale } from "@/lib/i18n";
import { getDictionary } from "@/server/dictionaries";
import {
  getArchiveStats,
  getEvents,
  getExhibitions,
  getFeaturedEvents,
  getTimelineNodes,
} from "@/server/queries/events";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const [dict, events, nodes, featured, exhibitions, stats] = await Promise.all([
    getDictionary(lang),
    getEvents(),
    getTimelineNodes(lang),
    getFeaturedEvents(),
    getExhibitions(),
    getArchiveStats(),
  ]);

  return (
    <>
      <Hero lang={lang} dict={dict} nodes={nodes} />
      <TimelinePreview events={events} lang={lang} dict={dict} />
      <FeaturedDiscoveries events={featured} lang={lang} dict={dict} />
      <ExhibitionsTeaser exhibitions={exhibitions} lang={lang} dict={dict} />
      <ArchiveEntry stats={stats} lang={lang} dict={dict} />
    </>
  );
}
