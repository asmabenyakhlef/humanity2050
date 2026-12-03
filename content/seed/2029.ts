import type { MuseumEventInput } from "@/schemas/event";

export const events2029: MuseumEventInput[] = [
  {
    slug: "2029-apophis-close-flyby",
    kind: "speculative",
    status: "draft",
    date: "2029-04-13",
    title: { en: "The world watches Apophis pass by", fr: "Le monde regarde passer Apophis" },
    summary: {
      en: "In this scenario, the asteroid Apophis passes about 32,000 km from Earth while observatories and probes study it together.",
      fr: "Dans ce scénario, l’astéroïde Apophis passe à environ 32 000 km de la Terre, observé conjointement par télescopes et sondes.",
    },
    body: {
      en: "Astronomers had long predicted that the asteroid Apophis would pass about 32,000 kilometres from Earth on 13 April 2029, with no risk of impact. In this imagined telling, the flyby becomes a shared public event: observatories, schools and space agencies exchange data in real time, and visiting probes measure how Earth’s gravity tugs at the rock. Building on the DART test of 2022, the campaign turns planetary defence from a specialist field into common knowledge. From 2050, it is remembered as a rehearsal that ended calmly.",
      fr: "Les astronomes avaient prévu de longue date que l’astéroïde Apophis passerait à environ 32 000 kilomètres de la Terre le 13 avril 2029, sans risque d’impact. Dans ce récit imaginé, le survol devient un événement public partagé : observatoires, écoles et agences spatiales échangent leurs données en temps réel, et des sondes venues sur place mesurent comment la gravité terrestre agit sur le rocher. Dans le sillage du test DART de 2022, la campagne fait de la défense planétaire un savoir commun plutôt qu’une affaire de spécialistes. Vue de 2050, elle reste une répétition générale qui s’est achevée dans le calme.",
    },
    domains: ["space", "science"],
    regions: ["global"],
    basedOn: ["2022-dart-asteroid-deflection"],
    sources: [
      {
        title: "Apophis",
        publisher: "NASA Science",
        url: "https://science.nasa.gov/solar-system/asteroids/apophis/",
        accessed: "2026-12-03",
      },
    ],
  },
  {
    slug: "2029-public-register-of-ai-models",
    kind: "speculative",
    status: "draft",
    date: "2029",
    title: { en: "A public register of powerful AI models", fr: "Un registre public des modèles d’IA puissants" },
    summary: {
      en: "In this scenario, an international register lists powerful AI models, who built them, how they were tested and the incidents reported.",
      fr: "Dans ce scénario, un registre international recense les modèles d’IA puissants, leurs concepteurs, leurs tests et les incidents signalés.",
    },
    body: {
      en: "In this imagined 2029, a group of countries opens a shared public register of the most capable AI models. Each entry lists who built a model, how it was tested, what it may be used for and any serious incidents reported. The idea extends risk-based laws such as the European Union’s AI Act and responds to the rapid spread of chatbots after 2022. Curators in 2050 show it as an unglamorous but lasting step: AI became easier to question once people could see what was running.",
      fr: "Dans ce 2029 imaginé, un groupe de pays ouvre un registre public commun des modèles d’IA les plus puissants. Chaque fiche indique qui a conçu le modèle, comment il a été testé, à quels usages il est destiné et quels incidents graves ont été signalés. L’idée prolonge les lois fondées sur le risque, comme le règlement européen sur l’IA, et répond à la diffusion rapide des agents conversationnels après 2022. Les conservateurs de 2050 y voient une étape discrète mais durable : l’IA devient plus facile à interroger dès que l’on sait ce qui fonctionne.",
    },
    domains: ["technology", "politics"],
    regions: ["global"],
    basedOn: ["2024-eu-ai-act-in-force", "2022-chatgpt-public-release"],
    sources: [
      {
        title: "AI Act enters into force",
        publisher: "European Commission",
        url: "https://commission.europa.eu/news/ai-act-enters-force-2024-08-01_en",
        date: "2024-08-01",
        accessed: "2026-12-03",
      },
    ],
  },
];
