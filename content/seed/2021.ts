import type { MuseumEventInput } from "@/schemas/event";

export const events2021: MuseumEventInput[] = [
  {
    slug: "2021-james-webb-launch",
    kind: "historical",
    status: "draft",
    date: "2021-12-25",
    title: { en: "The James Webb Space Telescope launches", fr: "Lancement du télescope spatial James Webb" },
    summary: {
      en: "Built by NASA with the European and Canadian space agencies, the Webb telescope launched to observe the early universe.",
      fr: "Construit par la NASA avec les agences spatiales européenne et canadienne, le télescope Webb décolle pour observer l’Univers primitif.",
    },
    body: {
      en: "On 25 December 2021, the James Webb Space Telescope lifted off from Kourou, French Guiana. Built by NASA with the European and Canadian space agencies, it observes mainly in infrared light, which lets it see through cosmic dust and look back towards the first galaxies. Its first images, released in 2022, opened a new period of discovery in astronomy.",
      fr: "Le 25 décembre 2021, le télescope spatial James Webb décolle de Kourou, en Guyane. Construit par la NASA avec les agences spatiales européenne et canadienne, il observe principalement dans l’infrarouge, ce qui lui permet de voir à travers la poussière cosmique et de remonter vers les premières galaxies. Ses premières images, publiées en 2022, ouvrent une nouvelle période de découvertes en astronomie.",
    },
    domains: ["space", "science"],
    regions: ["global"],
    confidence: "established",
    sources: [
      {
        title: "James Webb Space Telescope",
        publisher: "NASA Science",
        url: "https://science.nasa.gov/mission/webb/",
        accessed: "2026-12-03",
      },
    ],
  },
];
