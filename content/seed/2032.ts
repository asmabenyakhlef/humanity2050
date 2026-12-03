import type { MuseumEventInput } from "@/schemas/event";

export const events2032: MuseumEventInput[] = [
  {
    slug: "2032-one-injection-sickle-cell-treatment",
    kind: "speculative",
    status: "draft",
    date: "2032",
    title: { en: "One injection to treat sickle cell disease", fr: "Une injection d’édition génétique contre la drépanocytose" },
    summary: {
      en: "In this scenario, a gene-editing treatment given as a single injection is approved for sickle cell disease in several African countries.",
      fr: "Dans ce scénario, un traitement d’édition génétique administré en une seule injection est autorisé contre la drépanocytose dans plusieurs pays africains.",
    },
    body: {
      en: "The first CRISPR medicine, approved in 2023, was made by editing each patient’s own blood stem cells outside the body, a long and costly process. In this imagined 2032, a new generation of treatment edits those cells directly inside the body through a single injection. Health agencies in several African countries, where sickle cell disease is most common, approve it alongside regional manufacturing. Curators in 2050 present it as a turning point in access as much as in science: a cure designed with those who needed it most.",
      fr: "Le premier médicament CRISPR, autorisé en 2023, était fabriqué en modifiant hors du corps les cellules souches sanguines de chaque patient, un procédé long et coûteux. Dans ce 2032 imaginé, une nouvelle génération de traitement modifie ces cellules directement dans l’organisme, en une seule injection. Les agences sanitaires de plusieurs pays africains, où la drépanocytose est la plus répandue, l’autorisent en même temps qu’une production régionale. Les conservateurs de 2050 y voient un tournant de l’accès aux soins autant que de la science : un traitement conçu avec ceux qui en avaient le plus besoin.",
    },
    domains: ["health", "science"],
    regions: ["global"],
    basedOn: ["2023-first-crispr-therapy-approved", "2012-crispr-cas9-gene-editing"],
    sources: [
      {
        title: "FDA Approves First Gene Therapies to Treat Patients with Sickle Cell Disease",
        publisher: "U.S. Food and Drug Administration",
        url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease",
        date: "2023-12-08",
        accessed: "2026-12-03",
      },
    ],
  },
  {
    slug: "2032-solar-largest-power-source",
    kind: "speculative",
    status: "draft",
    date: "2032",
    title: { en: "Solar becomes the largest source of electricity", fr: "Le solaire devient la première source d’électricité" },
    summary: {
      en: "In this scenario, solar panels generate more of the world’s electricity over a year than any other single source.",
      fr: "Dans ce scénario, les panneaux solaires produisent sur une année plus d’électricité mondiale que toute autre source.",
    },
    body: {
      en: "In this imagined 2032, annual statistics show that solar power has overtaken coal, gas, hydropower and wind to become the world’s largest source of electricity. The shift follows years of falling panel prices and the pledge made at COP28 in 2023 to triple renewable capacity by 2030. Batteries absorb the midday surplus and cover the evening peak on many grids, though storage and transmission lines remain bottlenecks. From 2050, curators note that the change was driven as much by cost as by climate policy.",
      fr: "Dans ce 2032 imaginé, les statistiques annuelles montrent que l’énergie solaire a dépassé le charbon, le gaz, l’hydroélectricité et l’éolien pour devenir la première source d’électricité au monde. Ce basculement suit des années de baisse du prix des panneaux et l’engagement pris à la COP28, en 2023, de tripler les capacités renouvelables d’ici 2030. Sur de nombreux réseaux, des batteries absorbent le surplus de midi et couvrent le pic du soir, même si le stockage et les lignes électriques restent des goulets d’étranglement. Depuis 2050, les conservateurs soulignent que le coût a compté autant que la politique climatique.",
    },
    domains: ["climate", "economy", "technology"],
    regions: ["global"],
    basedOn: ["2023-cop28-fossil-fuel-transition", "2015-paris-agreement"],
    sources: [
      {
        title: "Renewables 2024",
        publisher: "International Energy Agency",
        url: "https://www.iea.org/reports/renewables-2024",
        date: "2024-10-09",
        accessed: "2026-12-03",
      },
    ],
  },
];
