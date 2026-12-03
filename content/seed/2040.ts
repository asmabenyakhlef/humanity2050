import type { MuseumEventInput } from "@/schemas/event";

export const events2040: MuseumEventInput[] = [
  {
    slug: "2040-almost-everyone-online",
    kind: "speculative",
    status: "draft",
    date: "2040",
    title: { en: "Almost everyone on Earth is online", fr: "Presque toute l’humanité est connectée" },
    summary: {
      en: "In this scenario, affordable networks and devices bring the share of people who have never used the internet below one in fifty.",
      fr: "Dans ce scénario, des réseaux et des appareils abordables font passer sous un sur cinquante la part des personnes n’ayant jamais utilisé Internet.",
    },
    body: {
      en: "In 2024 the International Telecommunication Union reported that internet use kept growing but that universal access remained out of reach. In this imagined 2040, low-orbit satellites, community networks and inexpensive smartphones bring the share of people who have never been online below 2 per cent. Many countries treat connectivity as a public service, like water or electricity. Curators in 2050 trace a line from the first touchscreen phones of 2007 to this moment, while noting that being connected did not guarantee skills, safety or fair prices.",
      fr: "En 2024, l’Union internationale des télécommunications constatait que l’usage d’Internet progressait, mais que l’accès universel restait hors d’atteinte. Dans ce 2040 imaginé, satellites en orbite basse, réseaux communautaires et smartphones bon marché font passer sous 2 % la part des personnes n’ayant jamais été en ligne. De nombreux pays traitent la connexion comme un service public, au même titre que l’eau ou l’électricité. Les conservateurs de 2050 tracent une ligne entre les premiers téléphones tactiles de 2007 et ce moment, tout en notant qu’être connecté ne garantit ni les compétences, ni la sécurité, ni des prix équitables.",
    },
    domains: ["society", "technology"],
    regions: ["global"],
    basedOn: ["2007-iphone-goes-on-sale", "2022-world-population-8-billion"],
    sources: [
      {
        title: "Facts and Figures 2024",
        publisher: "International Telecommunication Union",
        url: "https://www.itu.int/itu-d/reports/statistics/facts-figures-2024/",
        date: "2024",
        accessed: "2026-12-03",
      },
    ],
  },
];
