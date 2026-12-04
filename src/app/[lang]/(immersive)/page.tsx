import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { MuseumLoader } from "@/scenes/Museum/MuseumLoader";
import { getArtifactModels } from "@/server/assets";
import { getDictionary } from "@/server/dictionaries";
import { getMuseumExhibits } from "@/server/queries/exhibits";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: { absolute: `HUMANITY 2050 · ${dict.museum.title}` } };
}

export default async function MuseumPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [dict, exhibits, models] = await Promise.all([getDictionary(lang), getMuseumExhibits(lang), getArtifactModels()]);

  // In the museum the future records are told by the AI that comes from that future: no "speculative" tag there.
  return (
    <MuseumLoader
      lang={lang}
      exhibits={exhibits}
      models={models}
      labels={{ ...dict.museum, kind: { ...dict.kind, speculative: dict.museum.futureKind }, domains: dict.domains }}
    />
  );
}
