import type { MuseumEventInput } from "@/schemas/event";

export const events2033: MuseumEventInput[] = [
  {
    slug: "2033-early-warnings-for-everyone",
    kind: "speculative",
    status: "draft",
    date: "2033",
    title: { en: "Early warnings reach every person on Earth", fr: "Des alertes précoces pour toute la planète" },
    summary: {
      en: "In this scenario, AI-assisted forecasts and mobile alerts finally put every person within reach of a disaster early warning system.",
      fr: "Dans ce scénario, des prévisions assistées par l’IA et des alertes mobiles mettent enfin chaque personne à portée d’un système d’alerte précoce.",
    },
    body: {
      en: "The United Nations Early Warnings for All initiative aimed to protect everyone on Earth with early warning systems for hazardous weather, water and climate events by the end of 2027. In this imagined 2033, the goal is reached six years late. AI weather models that run on modest computers, low-cost sensors and mobile phone alerts extend forecasts to regions that once had none. As years as hot as 2024 become common, the warnings save lives in storms, floods and heatwaves. Curators in 2050 call it adaptation’s quiet success.",
      fr: "L’initiative des Nations unies « Alertes précoces pour tous » visait à protéger chaque habitant de la Terre par des systèmes d’alerte face aux phénomènes météorologiques, hydrologiques et climatiques dangereux d’ici fin 2027. Dans ce 2033 imaginé, l’objectif est atteint avec six ans de retard. Des modèles météorologiques fondés sur l’IA et capables de tourner sur des ordinateurs modestes, des capteurs bon marché et des alertes sur téléphone portable étendent les prévisions à des régions qui n’en avaient pas. Alors que des années aussi chaudes que 2024 deviennent courantes, ces alertes sauvent des vies lors de tempêtes, d’inondations et de canicules. Les conservateurs de 2050 y voient la réussite discrète de l’adaptation.",
    },
    domains: ["climate", "technology", "society"],
    regions: ["global"],
    basedOn: ["2025-first-year-above-1-5c", "2015-paris-agreement"],
    sources: [
      {
        title: "Early Warnings for All",
        publisher: "World Meteorological Organization",
        url: "https://wmo.int/activities/early-warnings-all",
        accessed: "2026-12-03",
      },
    ],
  },
];
