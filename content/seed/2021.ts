import type { MuseumEventInput } from "@/schemas/event";

export const events2021: MuseumEventInput[] = [
  {
    slug: "2021-james-webb-launch",
    kind: "historical",
    status: "verified",
    date: "2021-12-25",
    title: { en: "The James Webb Space Telescope launches", fr: "Lancement du télescope spatial James Webb" },
    summary: {
      en: "Built by NASA with the European and Canadian space agencies, the Webb telescope launched to observe the early universe.",
      fr: "Construit par la NASA avec les agences spatiales européenne et canadienne, le télescope Webb décolle pour observer l’Univers primitif.",
    },
    body: {
      en: "On 25 December 2021, the James Webb Space Telescope lifted off from Kourou, French Guiana. Built by NASA with the European and Canadian space agencies, it observes mainly in infrared light, which lets it see through cosmic dust and look back towards the first galaxies. Its first images, released in 2022, opened a new period of discovery in modern astronomy.",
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
      {
        title: "Webb liftoff on Ariane 5 to unlock secrets of the Universe",
        publisher: "European Space Agency",
        url: "https://www.esa.int/Science_Exploration/Space_Science/Webb/Webb_liftoff_on_Ariane_5_to_unlock_secrets_of_the_Universe",
        date: "2021-12-25",
        accessed: "2026-12-03",
      },
    ],
  },
  {
    slug: "2021-ingenuity-first-flight-on-mars",
    kind: "historical",
    status: "verified",
    date: "2021-04-19",
    title: { en: "First powered flight on another planet", fr: "Premier vol motorisé sur une autre planète" },
    summary: {
      en: "NASA’s Ingenuity helicopter lifted off from the surface of Mars, the first powered, controlled flight on another planet.",
      fr: "L’hélicoptère Ingenuity de la NASA décolle du sol martien : c’est le premier vol motorisé et contrôlé sur une autre planète.",
    },
    body: {
      en: "On 19 April 2021, Ingenuity, a small helicopter carried to Mars by NASA’s Perseverance rover, rose a few metres into the thin Martian air, hovered briefly and landed. Flying there is difficult because the atmosphere is far thinner than Earth’s, and the helicopter had to carry out its flight on its own, following instructions sent in advance. Planned as a short technology demonstration, it proved that controlled flight was possible beyond Earth. It suggested that aerial robots could one day scout terrain for rovers and crews.",
      fr: "Le 19 avril 2021, Ingenuity, un petit hélicoptère amené sur Mars par le rover Perseverance de la NASA, s’élève de quelques mètres dans l’air ténu de la planète, reste un instant en vol stationnaire puis se pose. Voler là-bas est difficile, car l’atmosphère est bien plus ténue que celle de la Terre, et l’hélicoptère doit exécuter seul son vol à partir d’instructions envoyées à l’avance. Conçu comme une courte démonstration technologique, il prouve qu’un vol contrôlé est possible hors de la Terre. Il laisse entrevoir des robots volants capables un jour de reconnaître le terrain pour des rovers et des équipages.",
    },
    domains: ["space", "technology"],
    regions: ["US"],
    confidence: "established",
    sources: [
      {
        title: "NASA’s Ingenuity Mars Helicopter Succeeds in Historic First Flight",
        publisher: "NASA",
        url: "https://www.nasa.gov/news-release/nasas-ingenuity-mars-helicopter-succeeds-in-historic-first-flight/",
        date: "2021-04-19",
        accessed: "2026-12-03",
      },
      {
        title: "NASA’s Ingenuity Mars Helicopter Succeeds in Historic First Flight",
        publisher: "NASA Jet Propulsion Laboratory (JPL)",
        url: "https://www.jpl.nasa.gov/news/nasas-ingenuity-mars-helicopter-succeeds-in-historic-first-flight",
        date: "2021-04-19",
        accessed: "2026-12-03",
      },
    ],
  },
];
