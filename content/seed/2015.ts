import type { MuseumEventInput } from "@/schemas/event";

export const events2015: MuseumEventInput[] = [
  {
    slug: "2015-paris-agreement",
    kind: "historical",
    status: "draft",
    date: "2015-12-12",
    title: { en: "The Paris Agreement is adopted", fr: "Adoption de l’Accord de Paris" },
    summary: {
      en: "At COP21 in Paris, governments adopted a global agreement to hold warming well below 2 °C.",
      fr: "À la COP21 de Paris, les gouvernements adoptent un accord mondial pour contenir le réchauffement nettement sous 2 °C.",
    },
    body: {
      en: "On 12 December 2015, at the twenty-first Conference of the Parties (COP21) in Paris, governments adopted a climate agreement covering almost every country. It set the goal of holding global warming well below 2 °C above pre-industrial levels while pursuing efforts to limit it to 1.5 °C. Each country sets its own targets, to be reviewed and strengthened every five years. The agreement became the reference point for climate policy in the decade that followed.",
      fr: "Le 12 décembre 2015, lors de la vingt-et-unième Conférence des Parties (COP21) à Paris, les gouvernements adoptent un accord sur le climat couvrant la quasi-totalité des pays. Il fixe l’objectif de contenir le réchauffement nettement en dessous de 2 °C par rapport à l’ère préindustrielle, tout en poursuivant l’effort pour le limiter à 1,5 °C. Chaque pays fixe ses propres objectifs, revus et renforcés tous les cinq ans. L’accord devient la référence des politiques climatiques de la décennie suivante.",
    },
    domains: ["climate", "politics"],
    regions: ["global"],
    confidence: "established",
    sources: [
      {
        title: "Paris Agreement (Chapter XXVII-7.d)",
        publisher: "United Nations Treaty Collection",
        url: "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27",
        accessed: "2026-12-03",
      },
    ],
  },
];
