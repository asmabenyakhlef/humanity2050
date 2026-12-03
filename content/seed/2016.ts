import type { MuseumEventInput } from "@/schemas/event";

export const events2016: MuseumEventInput[] = [
  {
    slug: "2016-gravitational-waves-detected",
    kind: "historical",
    status: "verified",
    date: "2016-02-11",
    title: { en: "Gravitational waves detected for the first time", fr: "Première détection d’ondes gravitationnelles" },
    summary: {
      en: "The LIGO and Virgo collaborations announced the first direct detection of gravitational waves, produced by two merging black holes.",
      fr: "Les collaborations LIGO et Virgo annoncent la première détection directe d’ondes gravitationnelles, émises par la fusion de deux trous noirs.",
    },
    body: {
      en: "On 11 February 2016, scientists announced that the LIGO detectors in the United States had recorded gravitational waves on 14 September 2015. These tiny ripples in space-time, predicted by Albert Einstein a century earlier, came from two black holes that merged about 1.3 billion years ago. The result was published in Physical Review Letters by the LIGO Scientific Collaboration and the Virgo Collaboration. It opened a new way to study the universe: sensing violent cosmic events directly rather than only through the light they emit.",
      fr: "Le 11 février 2016, des scientifiques annoncent que les détecteurs LIGO, aux États-Unis, ont enregistré des ondes gravitationnelles le 14 septembre 2015. Ces infimes ondulations de l’espace-temps, prédites par Albert Einstein un siècle plus tôt, proviennent de deux trous noirs qui ont fusionné il y a environ 1,3 milliard d’années. Le résultat est publié dans Physical Review Letters par les collaborations scientifiques LIGO et Virgo. Il ouvre une nouvelle façon d’étudier l’Univers : percevoir directement des événements cosmiques violents, et non plus seulement à travers la lumière qu’ils émettent.",
    },
    domains: ["science", "space"],
    regions: ["US", "global"],
    confidence: "established",
    sources: [
      {
        title: "Observation of Gravitational Waves from a Binary Black Hole Merger",
        publisher: "Physical Review Letters (American Physical Society)",
        url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.116.061102",
        date: "2016-02-11",
        accessed: "2026-12-03",
      },
      {
        title: "Gravitational Waves Detected 100 Years After Einstein’s Prediction",
        publisher: "LIGO Laboratory, Caltech",
        url: "https://www.ligo.caltech.edu/news/ligo20160211",
        date: "2016-02-11",
        accessed: "2026-12-03",
      },
    ],
  },
  {
    slug: "2016-alphago-defeats-lee-sedol",
    kind: "historical",
    status: "verified",
    date: "2016-03",
    title: { en: "AlphaGo defeats a Go champion", fr: "AlphaGo bat un champion de go" },
    summary: {
      en: "DeepMind’s AlphaGo program beat professional Go player Lee Sedol four games to one in a match held in Seoul.",
      fr: "Le programme AlphaGo de DeepMind bat le joueur professionnel de go Lee Sedol quatre parties à une, lors d’un match disputé à Séoul.",
    },
    body: {
      en: "In March 2016, AlphaGo, a program developed by Google’s DeepMind, played a five-game match of Go against Lee Sedol in Seoul, South Korea, and won four games. Go had long been seen as a hard challenge for computers because the number of possible positions is vast. AlphaGo combined deep neural networks with tree search, an approach its designers had described in the journal Nature that January. According to DeepMind, more than 200 million people watched. The match became a reference point for the progress of machine learning.",
      fr: "En mars 2016, AlphaGo, un programme conçu par DeepMind, filiale de Google, affronte Lee Sedol au go lors d’un match en cinq parties à Séoul, en Corée du Sud, et en remporte quatre. Le go passait depuis longtemps pour un défi redoutable pour les ordinateurs, tant le nombre de positions possibles est immense. AlphaGo combine des réseaux de neurones profonds et une recherche arborescente, une approche décrite par ses concepteurs dans la revue Nature en janvier. Selon DeepMind, plus de 200 millions de personnes suivent le match. Il devient un repère des progrès de l’apprentissage automatique.",
    },
    domains: ["technology", "science"],
    regions: ["KR", "global"],
    confidence: "established",
    sources: [
      {
        title: "AlphaGo",
        publisher: "Google DeepMind",
        url: "https://deepmind.google/research/breakthroughs/alphago/",
        accessed: "2026-12-03",
      },
      {
        title: "What we learned in Seoul with AlphaGo",
        publisher: "Google (The Keyword)",
        url: "https://blog.google/technology/ai/what-we-learned-in-seoul-with-alphago/",
        date: "2016-03-16",
        accessed: "2026-12-03",
      },
      {
        title: "Mastering the game of Go with deep neural networks and tree search",
        publisher: "Nature",
        url: "https://doi.org/10.1038/nature16961",
        date: "2016-01-27",
        accessed: "2026-12-03",
      },
    ],
  },
];
