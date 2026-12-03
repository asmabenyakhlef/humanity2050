import type { Metadata } from "next";
import { Suspense } from "react";
import { isLocale, localize } from "@/lib/i18n";
import { getEvent, getEvents } from "@/server/queries/events";
import { EventDetails } from "./EventDetails";

export async function generateStaticParams() {
  return (await getEvents()).map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/event/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const found = isLocale(lang) ? await getEvent(slug) : null;
  if (!found || !isLocale(lang)) return {};
  return { title: localize(found.event.title, lang), description: localize(found.event.summary, lang) };
}

/**
 * The slug is URL data: reading it outside Suspense would tie the shared App Shell to one URL
 * (partialPrefetching). The shell stays URL-independent; the event streams in behind the boundary.
 */
export default function EventPage({ params }: PageProps<"/[lang]/event/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden className="shell min-h-hero py-16 lg:py-24" />}>
      <EventDetails params={params} />
    </Suspense>
  );
}
