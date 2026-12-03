import type { Metadata } from "next";
import { Suspense } from "react";
import { isLocale, localize } from "@/lib/i18n";
import { getRoom, getRoomSlugs } from "@/server/queries/museum";
import { RoomDetails } from "./RoomDetails";

export async function generateStaticParams() {
  return (await getRoomSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/exhibitions/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const found = isLocale(lang) ? await getRoom(slug) : null;
  if (!found || !isLocale(lang)) return {};
  return { title: localize(found.room.title, lang), description: localize(found.room.summary, lang) };
}

/** Same shell pattern as the event page: the slug is URL data, so the room streams in behind Suspense. */
export default function RoomPage({ params }: PageProps<"/[lang]/exhibitions/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden className="shell min-h-hero py-16 lg:py-24" />}>
      <RoomDetails params={params} />
    </Suspense>
  );
}
