import type { MuseumEventInput } from "@/schemas/event";

export const events2030: MuseumEventInput[] = [
  {
    slug: "2030-thirty-by-thirty-census",
    kind: "speculative",
    status: "draft",
    date: "2030",
    title: { en: "The first 30 by 30 census", fr: "Le premier recensement « 30 × 30 »" },
    summary: {
      en: "In this imagined 2030, a global census measures how close the world came to protecting 30% of land and sea.",
      fr: "Dans ce 2030 imaginé, un recensement mondial mesure l’écart avec l’objectif de protéger 30 % des terres et des mers.",
    },
    body: {
      en: "In this scenario, the year 2030 closes with a global census of protected land, rivers and seas, measured against the target agreed in 2022 to conserve 30 per cent of them. Satellite maps and community records are combined into a single public atlas. Some regions exceed the goal; others fall short. Looking back from 2050, the census is remembered less for its numbers than for making the gap visible.",
      fr: "Dans ce scénario, l’année 2030 se clôt par un recensement mondial des terres, rivières et mers protégées, comparé à l’objectif fixé en 2022 d’en préserver 30 %. Cartes satellites et relevés communautaires sont réunis dans un atlas public unique. Certaines régions dépassent l’objectif, d’autres restent en deçà. Vu depuis 2050, ce recensement marque moins par ses chiffres que parce qu’il a rendu l’écart visible.",
    },
    domains: ["climate", "society"],
    regions: ["global"],
    basedOn: ["2022-kunming-montreal-biodiversity-framework", "2015-paris-agreement"],
    sources: [
      {
        title: "2030 Targets (with Guidance Notes) — Kunming-Montreal Global Biodiversity Framework",
        publisher: "Convention on Biological Diversity",
        url: "https://www.cbd.int/gbf/targets",
        accessed: "2026-12-03",
      },
    ],
  },
];
