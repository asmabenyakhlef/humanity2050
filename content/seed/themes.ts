/**
 * The seven exhibition themes. Each mixes real events (2006–2026) with the speculative
 * events (2027–2046) that extrapolate from them.
 */
import type { ExhibitionInput } from "@/schemas/exhibition";

export const themeExhibitions: ExhibitionInput[] = [
  {
    slug: "machines-that-learn",
    type: "permanent",
    status: "planned",
    title: { en: "Machines that learn", fr: "Des machines qui apprennent" },
    summary: {
      en: "From a Go match to a public chatbot and a Nobel Prize: how artificial intelligence left the lab, and how societies tried to govern it.",
      fr: "D’une partie de go à un agent conversationnel public et à un prix Nobel : comment l’intelligence artificielle est sortie des laboratoires, et comment les sociétés ont tenté de l’encadrer.",
    },
    eventSlugs: [
      "2016-alphago-defeats-lee-sedol", "2022-chatgpt-public-release", "2024-eu-ai-act-in-force",
      "2024-nobel-protein-structure-ai", "2029-public-register-of-ai-models", "2036-ai-designed-antibiotic",
      "2039-translation-for-every-language",
    ],
  },
  {
    slug: "rewriting-medicine",
    type: "permanent",
    status: "planned",
    title: { en: "Rewriting medicine", fr: "Réécrire la médecine" },
    summary: {
      en: "Reprogrammed cells, gene editing and a pandemic: discoveries that changed how we treat disease, and the imagined cures that build on them.",
      fr: "Cellules reprogrammées, édition génétique et pandémie : des découvertes qui ont changé la façon de soigner, et les traitements imaginés qui en découlent.",
    },
    eventSlugs: [
      "2006-induced-pluripotent-stem-cells", "2012-crispr-cas9-gene-editing", "2020-covid-19-pandemic",
      "2023-first-crispr-therapy-approved", "2032-one-injection-sickle-cell-treatment",
      "2034-vaccine-within-100-days", "2035-lab-grown-liver-tissue",
    ],
  },
  {
    slug: "exploring-the-cosmos",
    type: "permanent",
    status: "planned",
    title: { en: "Exploring the cosmos", fr: "Explorer le cosmos" },
    summary: {
      en: "Ripples in space-time, a black hole’s shadow and a nudged asteroid: how new instruments widened our view, and where they might lead.",
      fr: "Ondulations de l’espace-temps, ombre d’un trou noir, astéroïde dévié : comment de nouveaux instruments ont élargi notre regard, et où ils pourraient mener.",
    },
    eventSlugs: [
      "2016-gravitational-waves-detected", "2019-first-black-hole-image", "2021-james-webb-launch",
      "2022-dart-asteroid-deflection", "2029-apophis-close-flyby", "2041-first-crewed-mars-landing",
      "2044-possible-sign-of-life-on-exoplanet",
    ],
  },
  {
    slug: "a-planet-under-pressure",
    type: "permanent",
    status: "planned",
    title: { en: "A planet under pressure", fr: "Une planète sous pression" },
    summary: {
      en: "Climate and nature agreements, a record-breaking year and the futures they point to: how societies tried to keep the planet habitable.",
      fr: "Accords sur le climat et la nature, année record et avenirs possibles : comment les sociétés ont tenté de garder la planète habitable.",
    },
    eventSlugs: [
      "2015-paris-agreement", "2022-kunming-montreal-biodiversity-framework", "2025-first-year-above-1-5c",
      "2030-thirty-by-thirty-census", "2033-early-warnings-for-everyone", "2045-a-third-of-the-ocean-protected",
    ],
  },
  {
    slug: "robots-among-us",
    type: "permanent",
    status: "planned",
    title: { en: "Robots among us", fr: "Des robots parmi nous" },
    summary: {
      en: "From driverless taxis to a helicopter on Mars: machines that move and act on their own, and the roles they might take on next.",
      fr: "Des taxis sans chauffeur à un hélicoptère sur Mars : des machines qui se déplacent et agissent seules, et les rôles qu’elles pourraient prendre ensuite.",
    },
    eventSlugs: [
      "2018-waymo-one-robotaxi-service", "2021-ingenuity-first-flight-on-mars", "2031-driverless-rural-shuttles",
      "2037-care-robots-at-home", "2043-robots-build-lunar-habitat",
    ],
  },
  {
    slug: "energy-and-mobility",
    type: "permanent",
    status: "planned",
    title: { en: "Energy and mobility", fr: "Énergie et mobilité" },
    summary: {
      en: "A fusion breakthrough, a pledge to move beyond fossil fuels and imagined turning points in how the world is powered and travels.",
      fr: "Une percée de la fusion, un engagement à dépasser les énergies fossiles et des tournants imaginés dans notre façon de produire l’énergie et de nous déplacer.",
    },
    eventSlugs: [
      "2022-nif-fusion-ignition", "2023-cop28-fossil-fuel-transition", "2032-solar-largest-power-source",
      "2035-half-of-new-cars-electric", "2038-fusion-electricity-grid",
    ],
  },
  {
    slug: "how-we-live-together",
    type: "permanent",
    status: "planned",
    title: { en: "How we live together", fr: "Comment nous vivons ensemble" },
    summary: {
      en: "A phone in every pocket, a financial crash and eight billion people: shifts in how humanity connects, shares and decides together.",
      fr: "Un téléphone dans chaque poche, un krach financier et huit milliards d’humains : comment l’humanité se relie, partage et décide ensemble.",
    },
    eventSlugs: [
      "2007-iphone-goes-on-sale", "2008-lehman-brothers-bankruptcy", "2022-world-population-8-billion",
      "2040-almost-everyone-online", "2046-assembly-for-future-generations",
    ],
  },
];
