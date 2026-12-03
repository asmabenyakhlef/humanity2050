import type { MuseumEventInput } from "@/schemas/event";

export const events2023: MuseumEventInput[] = [
  {
    slug: "2023-first-crispr-therapy-approved",
    kind: "historical",
    status: "verified",
    date: "2023-11",
    title: { en: "First CRISPR gene-editing medicine approved", fr: "Premier médicament d’édition génétique CRISPR autorisé" },
    summary: {
      en: "The United Kingdom, then the United States, authorised Casgevy, the first medicine based on CRISPR gene editing, for sickle cell disease.",
      fr: "Le Royaume-Uni puis les États-Unis autorisent Casgevy, premier médicament fondé sur l’édition génétique CRISPR, contre la drépanocytose.",
    },
    body: {
      en: "In November 2023, the UK medicines regulator authorised Casgevy, the first licensed medicine to use the CRISPR gene-editing tool, for sickle cell disease and transfusion-dependent beta thalassaemia. Both are inherited blood disorders. The US Food and Drug Administration approved it for sickle cell disease on 8 December 2023. The treatment is made by editing each patient’s own blood stem cells. It reached patients about a decade after CRISPR-Cas9 was described as a programmable tool, and raised questions about how widely such complex, individual treatments could be offered.",
      fr: "En novembre 2023, l’autorité britannique du médicament autorise Casgevy, premier médicament homologué utilisant l’outil d’édition génétique CRISPR, contre la drépanocytose et la bêta-thalassémie dépendante des transfusions, deux maladies héréditaires du sang. La Food and Drug Administration américaine l’approuve contre la drépanocytose le 8 décembre 2023. Le traitement est fabriqué en modifiant les cellules souches sanguines de chaque patient. Il arrive une dizaine d’années après la description de CRISPR-Cas9 comme outil programmable, et pose la question de l’accès à des traitements aussi complexes et individualisés.",
    },
    domains: ["health", "science"],
    regions: ["GB", "US"],
    confidence: "established",
    sources: [
      {
        title: "MHRA authorises world-first gene therapy that aims to cure sickle-cell disease and transfusion-dependent β-thalassemia",
        publisher: "Medicines and Healthcare products Regulatory Agency (GOV.UK)",
        url: "https://www.gov.uk/government/news/mhra-authorises-world-first-gene-therapy-that-aims-to-cure-sickle-cell-disease-and-transfusion-dependent-thalassemia",
        date: "2023-11-16",
        accessed: "2026-12-03",
      },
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
    slug: "2023-cop28-fossil-fuel-transition",
    kind: "historical",
    status: "verified",
    date: "2023-12-13",
    title: { en: "COP28 calls for transition from fossil fuels", fr: "La COP28 appelle à s’éloigner des énergies fossiles" },
    summary: {
      en: "The UN climate conference in Dubai ended with an agreement recognising the need to transition away from fossil fuels in energy systems.",
      fr: "La conférence des Nations unies sur le climat, à Dubaï, s’achève sur un accord reconnaissant la nécessité de s’éloigner des énergies fossiles.",
    },
    body: {
      en: "On 13 December 2023, the UN climate conference COP28 in Dubai, United Arab Emirates, ended with an agreement that recognised the need to transition away from fossil fuels in energy systems. It was the first time a UN climate outcome addressed fossil fuels in this way. The text also called for tripling the world’s renewable energy capacity and doubling the rate of energy efficiency improvements by 2030. It did not call for a full phase-out, which many countries had sought. Its effect would depend on national climate plans.",
      fr: "Le 13 décembre 2023, la conférence des Nations unies sur le climat COP28, à Dubaï, aux Émirats arabes unis, s’achève sur un accord reconnaissant la nécessité d’une transition hors des énergies fossiles dans les systèmes énergétiques. C’est la première fois qu’un texte issu des négociations climatiques de l’ONU aborde ainsi les énergies fossiles. Il appelle aussi à tripler les capacités mondiales d’énergies renouvelables et à doubler le rythme des gains d’efficacité énergétique d’ici 2030. Il ne prévoit pas la sortie complète réclamée par de nombreux pays. Sa portée dépendra des plans climatiques nationaux.",
    },
    domains: ["climate", "politics", "economy"],
    regions: ["AE", "global"],
    confidence: "established",
    sources: [
      {
        title: "COP28 concludes with historic agreement to try to tackle the climate crisis",
        publisher: "World Meteorological Organization",
        url: "https://wmo.int/news/media-centre/cop28-concludes-historic-agreement-try-tackle-climate-crisis",
        date: "2023-12-13",
        accessed: "2026-12-03",
      },
      {
        title: "Climate Conference Delivers Agreement to Transition Away from Fossil Fuels",
        publisher: "Yale Environment 360",
        url: "https://e360.yale.edu/digest/cop28-dubai-agreement",
        date: "2023-12-13",
        accessed: "2026-12-03",
      },
      {
        title: "Unpacking COP28: Key outcomes from the Dubai climate talks, and what comes next",
        publisher: "UNCCD Library",
        url: "https://www.unccd.int/resources/unccd-library/unpacking-cop28-key-outcomes-dubai-climate-talks-and-what-comes-next",
        date: "2023",
        accessed: "2026-12-03",
      },
    ],
  },
];
