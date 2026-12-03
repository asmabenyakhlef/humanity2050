import type { MuseumEventInput } from "@/schemas/event";

export const events2022: MuseumEventInput[] = [
  {
    slug: "2022-dart-asteroid-deflection",
    kind: "historical",
    status: "verified",
    date: "2022-09-26",
    title: { en: "A spacecraft nudges an asteroid", fr: "Un vaisseau dévie un astéroïde" },
    summary: {
      en: "NASA’s DART spacecraft deliberately struck the small asteroid Dimorphos to test whether an impact could change an asteroid’s path.",
      fr: "La sonde DART de la NASA percute volontairement le petit astéroïde Dimorphos pour vérifier qu’un impact peut modifier sa trajectoire.",
    },
    body: {
      en: "On 26 September 2022, NASA’s Double Asteroid Redirection Test, or DART, flew into Dimorphos, a small asteroid orbiting a larger one called Didymos. Neither posed any threat to Earth; the pair was chosen as a safe target. Measurements later showed that the impact shortened Dimorphos’s orbit around Didymos by about 32 minutes, from 11 hours 55 minutes to 11 hours 23 minutes. It was the first test of planetary defence technology, showing that a spacecraft can measurably change the motion of an asteroid.",
      fr: "Le 26 septembre 2022, la sonde DART (Double Asteroid Redirection Test) de la NASA percute Dimorphos, un petit astéroïde en orbite autour d’un plus grand, Didymos. Aucun des deux ne menace la Terre ; le couple a été choisi comme cible sans danger. Les mesures montrent ensuite que l’impact a raccourci l’orbite de Dimorphos autour de Didymos d’environ 32 minutes, de 11 h 55 à 11 h 23. C’est le premier test d’une technologie de défense planétaire : il montre qu’un engin spatial peut modifier de façon mesurable le mouvement d’un astéroïde.",
    },
    domains: ["space", "science"],
    regions: ["US", "global"],
    confidence: "established",
    sources: [
      {
        title: "NASA’s DART Mission Hits Asteroid in First-Ever Planetary Defense Test",
        publisher: "NASA",
        url: "https://www.nasa.gov/news-release/nasas-dart-mission-hits-asteroid-in-first-ever-planetary-defense-test/",
        date: "2022-09-27",
        accessed: "2026-12-03",
      },
      {
        title: "NASA Confirms DART Mission Impact Changed Asteroid’s Motion in Space",
        publisher: "NASA",
        url: "https://www.nasa.gov/news-release/nasa-confirms-dart-mission-impact-changed-asteroids-motion-in-space/",
        date: "2022-10-11",
        accessed: "2026-12-03",
      },
    ],
  },
  {
    slug: "2022-world-population-8-billion",
    kind: "historical",
    status: "verified",
    date: "2022-11-15",
    title: { en: "World population reaches eight billion", fr: "La population mondiale atteint huit milliards" },
    summary: {
      en: "The United Nations marked 15 November 2022 as the day the world’s population reached eight billion people, based on its projections.",
      fr: "Les Nations unies retiennent le 15 novembre 2022 comme le jour où la population mondiale atteint huit milliards d’habitants, d’après leurs projections.",
    },
    body: {
      en: "The United Nations chose 15 November 2022 as the symbolic day on which the world’s population reached eight billion people. The date came from its demographic projections rather than from a single count. Marking the milestone, the UN Population Fund called for solidarity in advancing sustainable development for all. Growth was uneven: populations were still rising quickly in some countries and already shrinking in others. The milestone served as a reminder that population, development and the environment are closely linked.",
      fr: "Les Nations unies choisissent le 15 novembre 2022 comme jour symbolique où la population mondiale atteint huit milliards de personnes. La date provient de leurs projections démographiques et non d’un recensement unique. À cette occasion, le Fonds des Nations unies pour la population appelle à la solidarité pour un développement durable au bénéfice de tous. La croissance est inégale : la population augmente encore vite dans certains pays et diminue déjà dans d’autres. Ce cap rappelle combien population, développement et environnement sont liés.",
    },
    domains: ["society"],
    regions: ["global"],
    confidence: "established",
    sources: [
      {
        title: "As the world’s population hits 8 billion people, UN calls for solidarity in advancing sustainable development for all",
        publisher: "United Nations Population Fund (UNFPA)",
        url: "https://www.unfpa.org/press/world%E2%80%99s-population-hits-8-billion-people-un-calls-solidarity-advancing-sustainable",
        date: "2022-11-14",
        accessed: "2026-12-03",
      },
      {
        title: "World population hits eight billion",
        publisher: "Al Jazeera",
        url: "https://www.aljazeera.com/news/2022/11/15/un-world-population-hits-8-billion-mark",
        date: "2022-11-15",
        accessed: "2026-12-03",
      },
    ],
  },
  {
    slug: "2022-chatgpt-public-release",
    kind: "historical",
    status: "verified",
    date: "2022-11-30",
    title: { en: "ChatGPT opens to the public", fr: "ChatGPT s’ouvre au grand public" },
    summary: {
      en: "OpenAI released ChatGPT, a conversational system built on a large language model, as a free research preview open to anyone online.",
      fr: "OpenAI met en ligne ChatGPT, un système conversationnel fondé sur un grand modèle de langage, en accès libre et gratuit à titre expérimental.",
    },
    body: {
      en: "On 30 November 2022, the US company OpenAI made ChatGPT available as a free research preview. Users could type questions in everyday language and receive fluent written answers, drafts or computer code. According to estimates from the analytics firm Similarweb, reported by Time, it reached about 100 million monthly users in January 2023. Its answers could also be wrong or invented, which fuelled debates on education, work, copyright and safety. Within months, generative AI moved from research labs into offices, classrooms and homes.",
      fr: "Le 30 novembre 2022, l’entreprise américaine OpenAI met ChatGPT à disposition gratuitement, en version de recherche. Chacun peut poser des questions en langage courant et recevoir des réponses rédigées, des brouillons ou du code informatique. Selon des estimations de la société d’analyse Similarweb, rapportées par Time, l’outil atteint environ 100 millions d’utilisateurs mensuels en janvier 2023. Ses réponses peuvent aussi être fausses ou inventées, ce qui nourrit des débats sur l’éducation, le travail, le droit d’auteur et la sécurité. En quelques mois, l’IA générative passe des laboratoires aux bureaux, aux salles de classe et aux foyers.",
    },
    domains: ["technology", "society"],
    regions: ["US", "global"],
    confidence: "established",
    sources: [
      {
        title: "Introducing ChatGPT",
        publisher: "OpenAI",
        url: "https://openai.com/index/chatgpt/",
        date: "2022-11-30",
        accessed: "2026-12-03",
      },
      {
        title: "How ChatGPT Managed to Grow Faster Than TikTok or Instagram",
        publisher: "TIME",
        url: "https://time.com/6253615/chatgpt-fastest-growing/",
        date: "2023-02-08",
        accessed: "2026-12-03",
      },
    ],
  },
  {
    slug: "2022-nif-fusion-ignition",
    kind: "historical",
    status: "verified",
    date: "2022-12-05",
    title: { en: "Laser fusion achieves ignition", fr: "La fusion par laser atteint l’ignition" },
    summary: {
      en: "At the US National Ignition Facility, a fusion experiment released more energy than the laser energy delivered to its fuel target.",
      fr: "Au National Ignition Facility, aux États-Unis, une expérience de fusion libère plus d’énergie que celle des lasers envoyée sur la cible.",
    },
    body: {
      en: "Just after 1 a.m. on 5 December 2022, researchers at Lawrence Livermore National Laboratory in California fired the lasers of the National Ignition Facility at a tiny capsule of fusion fuel. The reactions released 3.15 megajoules of energy from 2.05 megajoules of laser energy delivered to the target, a result known as ignition. Scientists had pursued this goal for decades. A power plant based on fusion remained a distant prospect, but the experiment showed that controlled fusion could return more energy than was aimed at the fuel.",
      fr: "Peu après 1 h du matin, le 5 décembre 2022, des chercheurs du Lawrence Livermore National Laboratory, en Californie, tirent les lasers du National Ignition Facility sur une minuscule capsule de combustible. Les réactions de fusion libèrent 3,15 mégajoules d’énergie à partir de 2,05 mégajoules d’énergie laser envoyée sur la cible : c’est ce qu’on appelle l’ignition. Les scientifiques poursuivaient cet objectif depuis des décennies. Une centrale à fusion reste une perspective lointaine, mais l’expérience montre qu’une fusion contrôlée peut rendre plus d’énergie que celle dirigée sur le combustible.",
    },
    domains: ["science", "technology"],
    regions: ["US"],
    confidence: "established",
    sources: [
      {
        title: "DOE National Laboratory Makes History by Achieving Fusion Ignition",
        publisher: "U.S. Department of Energy",
        url: "https://www.energy.gov/articles/doe-national-laboratory-makes-history-achieving-fusion-ignition",
        date: "2022-12-12",
        accessed: "2026-12-03",
      },
      {
        title: "A shot for the ages: Fusion ignition breakthrough hailed as ‘one of the most impressive scientific feats of the 21st century’",
        publisher: "Lawrence Livermore National Laboratory",
        url: "https://www.llnl.gov/article/49301/lawrence-livermore-national-laboratory-achieves-fusion-ignition",
        date: "2022-12-14",
        accessed: "2026-12-03",
      },
    ],
  },
  {
    slug: "2022-kunming-montreal-biodiversity-framework",
    kind: "historical",
    status: "verified",
    date: "2022-12-19",
    title: { en: "A global agreement to protect nature", fr: "Un accord mondial pour protéger la nature" },
    summary: {
      en: "At the COP15 biodiversity conference in Montreal, governments adopted the Kunming-Montreal Global Biodiversity Framework, with 23 targets for 2030.",
      fr: "À la COP15 sur la biodiversité, à Montréal, les gouvernements adoptent le Cadre mondial de la biodiversité de Kunming-Montréal et ses 23 cibles pour 2030.",
    },
    body: {
      en: "On 19 December 2022, at the UN biodiversity conference COP15 in Montreal, governments adopted the Kunming-Montreal Global Biodiversity Framework. It set four goals and 23 targets to be reached by 2030. The best known aims to conserve at least 30 per cent of the world’s land, inland waters, coastal areas and oceans, often summarised as “30 by 30”. Progress depends on how each country turns the targets into national plans and funding. The framework gave governments, scientists and communities a shared yardstick for the decade.",
      fr: "Le 19 décembre 2022, à la conférence des Nations unies sur la biodiversité COP15, à Montréal, les gouvernements adoptent le Cadre mondial de la biodiversité de Kunming-Montréal. Il fixe quatre objectifs et 23 cibles à atteindre d’ici 2030. La plus connue vise à conserver au moins 30 % des terres, des eaux intérieures, des zones côtières et des océans de la planète, souvent résumée par la formule « 30 × 30 ». Les progrès dépendent de la manière dont chaque pays traduit ces cibles en plans nationaux et en financements. Le cadre donne aux gouvernements, aux scientifiques et aux communautés un repère commun pour la décennie.",
    },
    domains: ["climate", "politics"],
    regions: ["CA", "global"],
    confidence: "established",
    sources: [
      {
        title: "COP15: Nations Adopt Four Goals, 23 Targets for 2030 In Landmark UN Biodiversity Agreement",
        publisher: "Convention on Biological Diversity",
        url: "https://www.cbd.int/article/cop15-cbd-press-release-final-19dec2022",
        date: "2022-12-19",
        accessed: "2026-12-03",
      },
      {
        title: "2030 Targets (with Guidance Notes) — Kunming-Montreal Global Biodiversity Framework",
        publisher: "Convention on Biological Diversity",
        url: "https://www.cbd.int/gbf/targets",
        accessed: "2026-12-03",
      },
    ],
  },
];
