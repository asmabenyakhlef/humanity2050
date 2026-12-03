import type { MuseumEventInput } from "@/schemas/event";

export const events2041: MuseumEventInput[] = [
  {
    slug: "2041-first-crewed-mars-landing",
    kind: "speculative",
    status: "draft",
    date: "2041",
    title: { en: "Humans land on Mars", fr: "Des humains se posent sur Mars" },
    summary: {
      en: "In this scenario, an international crew lands on Mars after a journey of about seven months.",
      fr: "Dans ce scénario, un équipage international se pose sur Mars après un voyage d’environ sept mois.",
    },
    body: {
      en: "In this imagined 2041, an international crew of four lands on Mars after a journey of around seven months. The mission builds on the lunar programmes of the 2020s and 2030s, which tested habitats, life support and landing systems closer to Earth. The crew spends a month on the surface before returning. From 2050, the landing is shown alongside the questions it raised about cost, risk and who speaks for humanity beyond Earth.",
      fr: "Dans ce 2041 imaginé, un équipage international de quatre personnes se pose sur Mars après un voyage d’environ sept mois. La mission s’appuie sur les programmes lunaires des années 2020 et 2030, qui ont testé habitats, systèmes de survie et atterrisseurs plus près de la Terre. L’équipage passe un mois en surface avant le retour. Depuis 2050, l’atterrissage est présenté avec les questions qu’il a soulevées : le coût, le risque, et qui parle au nom de l’humanité hors de la Terre.",
    },
    domains: ["space", "society"],
    regions: ["global"],
    basedOn: ["2021-ingenuity-first-flight-on-mars", "2021-james-webb-launch"],
    sources: [
      {
        title: "Moon to Mars — NASA’s Artemis Program",
        publisher: "NASA",
        url: "https://www.nasa.gov/humans-in-space/artemis/",
        accessed: "2026-12-03",
      },
    ],
  },
];
