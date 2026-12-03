import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pickLabExhibits } from "@/lib/corridor";
import { isLocale } from "@/lib/i18n";
import { MuseumLoader } from "@/scenes/Museum/MuseumLoader";
import { getArtifactModels } from "@/server/assets";
import { getDictionary } from "@/server/dictionaries";
import { getMuseumExhibits } from "@/server/queries/exhibits";

export async function generateMetadata({ params }: PageProps<"/[lang]/lab">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.museum.labTitle, robots: { index: false } };
}

export default async function LabPage({ params }: PageProps<"/[lang]/lab">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const [dict, exhibits, models] = await Promise.all([getDictionary(lang), getMuseumExhibits(lang), getArtifactModels()]);

  return (
    <MuseumLoader
      lang={lang}
      exhibits={pickLabExhibits(exhibits)}
      models={models}
      labels={{ ...dict.museum, kind: dict.kind }}
    />
  );
}
