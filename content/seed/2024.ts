import type { MuseumEventInput } from "@/schemas/event";

export const events2024: MuseumEventInput[] = [
  {
    slug: "2024-eu-ai-act-in-force",
    kind: "historical",
    status: "verified",
    date: "2024-08-01",
    title: { en: "The EU’s AI Act enters into force", fr: "Le règlement européen sur l’IA entre en vigueur" },
    summary: {
      en: "The European Union’s Artificial Intelligence Act, a broad law that regulates AI according to its level of risk, entered into force.",
      fr: "Le règlement européen sur l’intelligence artificielle, une loi d’ensemble qui encadre l’IA selon son niveau de risque, entre en vigueur.",
    },
    body: {
      en: "On 1 August 2024, the European Union’s Artificial Intelligence Act entered into force. The European Parliament had endorsed it in March by 523 votes to 46, with 49 abstentions. The law sorts AI systems by the risks they pose: a few uses are banned, high-risk systems face strict obligations, and others must meet transparency rules so that people know when they are dealing with AI. Its obligations apply in stages over several years. As one of the first comprehensive AI laws, it shaped debates on AI governance well beyond Europe.",
      fr: "Le 1er août 2024, le règlement européen sur l’intelligence artificielle entre en vigueur. Le Parlement européen l’avait approuvé en mars par 523 voix contre 46 et 49 abstentions. Le texte classe les systèmes d’IA selon les risques qu’ils présentent : quelques usages sont interdits, les systèmes à haut risque sont soumis à des obligations strictes, et d’autres doivent respecter des règles de transparence pour que chacun sache quand il a affaire à une IA. Ses obligations s’appliquent par étapes sur plusieurs années. L’une des premières lois d’ensemble sur l’IA, elle influence les débats sur sa gouvernance bien au-delà de l’Europe.",
    },
    domains: ["technology", "politics"],
    regions: ["EU"],
    confidence: "established",
    sources: [
      {
        title: "AI Act enters into force",
        publisher: "European Commission",
        url: "https://commission.europa.eu/news/ai-act-enters-force-2024-08-01_en",
        date: "2024-08-01",
        accessed: "2026-12-03",
      },
      {
        title: "Artificial Intelligence Act: MEPs adopt landmark law",
        publisher: "European Parliament",
        url: "https://www.europarl.europa.eu/news/en/press-room/20240308IPR19015/artificial-intelligence-act-meps-adopt-landmark-law",
        date: "2024-03-13",
        accessed: "2026-12-03",
      },
    ],
  },
  {
    slug: "2024-nobel-protein-structure-ai",
    kind: "historical",
    status: "verified",
    date: "2024-10-09",
    title: { en: "A Nobel Prize for AI-predicted proteins", fr: "Un Nobel pour l’IA qui prédit les protéines" },
    summary: {
      en: "The Nobel Prize in Chemistry rewarded computational protein design and AlphaFold, an AI system that predicts the structure of proteins.",
      fr: "Le prix Nobel de chimie récompense la conception de protéines par ordinateur et AlphaFold, une IA qui prédit la structure des protéines.",
    },
    body: {
      en: "On 9 October 2024, the Nobel Prize in Chemistry was awarded half to David Baker of the University of Washington for computational protein design, and half jointly to Demis Hassabis and John Jumper of Google DeepMind for protein structure prediction. Their AI system, AlphaFold, predicts the three-dimensional shape of a protein from its sequence of amino acids, a long-standing problem in biology. According to DeepMind, more than two million researchers in 190 countries had used it. The prize marked AI’s arrival as a tool of fundamental science.",
      fr: "Le 9 octobre 2024, le prix Nobel de chimie est attribué pour moitié à David Baker, de l’université de Washington, pour la conception de protéines par ordinateur, et pour moitié à Demis Hassabis et John Jumper, de Google DeepMind, pour la prédiction de la structure des protéines. Leur système d’IA, AlphaFold, prédit la forme tridimensionnelle d’une protéine à partir de sa séquence d’acides aminés, un problème ancien de la biologie. Selon DeepMind, plus de deux millions de chercheurs dans 190 pays l’ont utilisé. Le prix consacre l’IA comme outil de la science fondamentale.",
    },
    domains: ["science", "health", "technology"],
    regions: ["global"],
    confidence: "established",
    sources: [
      {
        title: "Biochemist David Baker receives Nobel Prize",
        publisher: "UW Medicine Newsroom, University of Washington",
        url: "https://newsroom.uw.edu/news-releases/biochemist-david-baker-receives-nobel-prize",
        date: "2024-10-09",
        accessed: "2026-12-03",
      },
      {
        title: "Demis Hassabis & John Jumper awarded Nobel Prize in Chemistry",
        publisher: "Google DeepMind",
        url: "https://deepmind.google/discover/blog/demis-hassabis-john-jumper-awarded-nobel-prize-in-chemistry/",
        date: "2024-10-09",
        accessed: "2026-12-03",
      },
      {
        title: "Highly accurate protein structure prediction with AlphaFold",
        publisher: "Nature",
        url: "https://doi.org/10.1038/s41586-021-03819-2",
        date: "2021-07-15",
        accessed: "2026-12-03",
      },
    ],
  },
];
