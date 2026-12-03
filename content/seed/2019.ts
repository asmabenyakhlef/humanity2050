import type { MuseumEventInput } from "@/schemas/event";

export const events2019: MuseumEventInput[] = [
  {
    slug: "2019-first-black-hole-image",
    kind: "historical",
    status: "verified",
    date: "2019-04-10",
    title: { en: "First image of a black hole", fr: "Première image d’un trou noir" },
    summary: {
      en: "The Event Horizon Telescope collaboration published the first image of a black hole, at the heart of galaxy M87.",
      fr: "La collaboration Event Horizon Telescope publie la première image d’un trou noir, au cœur de la galaxie M87.",
    },
    body: {
      en: "On 10 April 2019, the Event Horizon Telescope collaboration revealed the first direct image of a black hole: a bright ring of glowing gas around a dark shadow at the centre of the galaxy Messier 87. The image combined observations from radio telescopes around the world, linked to act as a single Earth-sized instrument. It offered a visual confirmation of predictions made by general relativity.",
      fr: "Le 10 avril 2019, la collaboration Event Horizon Telescope dévoile la première image directe d’un trou noir : un anneau lumineux de gaz incandescent autour d’une ombre sombre, au centre de la galaxie Messier 87. L’image combine les observations de radiotélescopes répartis sur toute la planète, reliés pour fonctionner comme un instrument unique de la taille de la Terre. Elle offre une confirmation visuelle des prédictions de la relativité générale.",
    },
    domains: ["science", "space"],
    regions: ["global"],
    confidence: "established",
    sources: [
      {
        title: "Astronomers Capture First Image of a Black Hole",
        publisher: "European Southern Observatory (ESO)",
        url: "https://www.eso.org/public/news/eso1907/",
        date: "2019-04-10",
        accessed: "2026-12-03",
      },
      {
        title: "Astronomers capture first image of a black hole",
        publisher: "U.S. National Science Foundation",
        url: "https://www.nsf.gov/news/astronomers-capture-first-image-black-hole",
        date: "2019-04-10",
        accessed: "2026-12-03",
      },
    ],
  },
];
