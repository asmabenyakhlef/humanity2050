import type { MuseumEventInput } from "@/schemas/event";

export const events2036: MuseumEventInput[] = [
  {
    slug: "2036-ai-designed-antibiotic",
    kind: "speculative",
    status: "draft",
    date: "2036",
    title: { en: "An antibiotic designed with AI is approved", fr: "Un antibiotique conçu avec l’IA est autorisé" },
    summary: {
      en: "In this scenario, a new class of antibiotic, found with the help of AI models of protein structure, is approved against resistant bacteria.",
      fr: "Dans ce scénario, une nouvelle classe d’antibiotiques, découverte grâce à des modèles d’IA de structure des protéines, est autorisée contre des bactéries résistantes.",
    },
    body: {
      en: "The World Health Organization estimated that bacterial resistance to antibiotics was associated with more than 4.7 million deaths in 2021. In this imagined 2036, regulators approve the first antibiotic of a new class found largely with AI: models predicted how candidate molecules would bind to bacterial proteins, narrowing millions of options to a few dozen. Chemists and clinicians still spent years testing them. Curators in 2050 link it to the protein-structure tools honoured by the 2024 Nobel Prize, and to an earlier lesson from AlphaGo: machines can search spaces too vast for people alone.",
      fr: "L’Organisation mondiale de la santé estimait que la résistance des bactéries aux antibiotiques était associée à plus de 4,7 millions de décès en 2021. Dans ce 2036 imaginé, les autorités autorisent le premier antibiotique d’une nouvelle classe, découvert en grande partie grâce à l’IA : des modèles ont prédit comment des molécules candidates se lieraient aux protéines bactériennes, réduisant des millions de pistes à quelques dizaines. Chimistes et cliniciens ont tout de même consacré des années aux essais. Les conservateurs de 2050 le relient aux outils de prédiction des protéines salués par le prix Nobel 2024, et à une leçon plus ancienne d’AlphaGo : les machines peuvent explorer des espaces trop vastes pour les humains seuls.",
    },
    domains: ["health", "technology", "science"],
    regions: ["global"],
    basedOn: ["2024-nobel-protein-structure-ai", "2016-alphago-defeats-lee-sedol"],
    sources: [
      {
        title: "Antimicrobial resistance",
        publisher: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance",
        date: "2026-07-16",
        accessed: "2026-12-03",
      },
    ],
  },
];
