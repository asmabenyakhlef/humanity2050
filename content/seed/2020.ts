import type { MuseumEventInput } from "@/schemas/event";

export const events2020: MuseumEventInput[] = [
  {
    slug: "2020-covid-19-pandemic",
    kind: "historical",
    status: "verified",
    date: "2020-03-11",
    title: { en: "WHO declares COVID-19 a pandemic", fr: "L’OMS qualifie la COVID-19 de pandémie" },
    summary: {
      en: "The World Health Organization characterized the global spread of COVID-19 as a pandemic.",
      fr: "L’Organisation mondiale de la santé qualifie de pandémie la propagation mondiale de la COVID-19.",
    },
    body: {
      en: "On 11 March 2020, the World Health Organization described the global spread of COVID-19 as a pandemic. In the weeks that followed, many countries closed schools and borders and introduced lockdowns. Work, school and family life moved online for hundreds of millions of people. The pandemic accelerated vaccine research, exposed inequalities between and within countries, and changed how societies think about preparing for public health emergencies.",
      fr: "Le 11 mars 2020, l’Organisation mondiale de la santé qualifie de pandémie la propagation mondiale de la COVID-19. Dans les semaines qui suivent, de nombreux pays ferment écoles et frontières et instaurent des confinements. Le travail, l’école et la vie familiale basculent en ligne pour des centaines de millions de personnes. La pandémie accélère la recherche vaccinale, révèle des inégalités entre pays et en leur sein, et change la manière dont les sociétés se préparent aux urgences sanitaires.",
    },
    domains: ["health", "society"],
    regions: ["global"],
    confidence: "established",
    sources: [
      {
        title: "CDC Museum COVID-19 Timeline",
        publisher: "Centers for Disease Control and Prevention",
        url: "https://www.cdc.gov/museum/timeline/covid19.html",
        accessed: "2026-12-03",
      },
      {
        title: "WHO characterizes COVID-19 as a pandemic",
        publisher: "Pan American Health Organization (PAHO/WHO)",
        url: "https://www.paho.org/en/news/11-3-2020-who-characterizes-covid-19-pandemic",
        date: "2020-03-11",
        accessed: "2026-12-03",
      },
    ],
  },
];
