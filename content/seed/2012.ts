import type { MuseumEventInput } from "@/schemas/event";

export const events2012: MuseumEventInput[] = [
  {
    slug: "2012-crispr-cas9-gene-editing",
    kind: "historical",
    status: "verified",
    date: "2012",
    title: { en: "CRISPR-Cas9 becomes a programmable gene editor", fr: "CRISPR-Cas9 devient un outil d’édition génétique" },
    summary: {
      en: "Researchers showed that the bacterial CRISPR-Cas9 system can be programmed to cut DNA at chosen sites.",
      fr: "Des chercheuses montrent que le système bactérien CRISPR-Cas9 peut être programmé pour couper l’ADN à un endroit choisi.",
    },
    body: {
      en: "In 2012, a team led by Emmanuelle Charpentier and Jennifer Doudna described how a bacterial immune system, CRISPR-Cas9, could be guided by RNA to cut DNA at a chosen location. The method made gene editing faster, cheaper and more precise than earlier techniques. It spread rapidly through laboratories worldwide and raised new questions about medicine, agriculture and the ethics of editing human genes.",
      fr: "En 2012, une équipe dirigée par Emmanuelle Charpentier et Jennifer Doudna décrit comment un système immunitaire bactérien, CRISPR-Cas9, peut être guidé par de l’ARN pour couper l’ADN à un endroit précis. La méthode rend l’édition génétique plus rapide, moins coûteuse et plus précise que les techniques antérieures. Elle se diffuse rapidement dans les laboratoires du monde entier et soulève de nouvelles questions sur la médecine, l’agriculture et l’éthique de la modification des gènes humains.",
    },
    domains: ["science", "health"],
    regions: ["global"],
    confidence: "established",
    sources: [
      {
        title: "A Programmable Dual-RNA–Guided DNA Endonuclease in Adaptive Bacterial Immunity",
        publisher: "Science",
        url: "https://doi.org/10.1126/science.1225829",
        date: "2012-08-17",
        accessed: "2026-12-03",
      },
      {
        title: "Emmanuelle Charpentier honoured with the 2020 Nobel Prize in Chemistry",
        publisher: "Max Planck Society",
        url: "https://www.mpg.de/15502390/emmanuelle-charpentier-2020-nobel-prize-in-chemistry",
        date: "2020-10-07",
        accessed: "2026-12-03",
      },
    ],
  },
];
