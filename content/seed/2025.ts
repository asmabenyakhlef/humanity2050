import type { MuseumEventInput } from "@/schemas/event";

export const events2025: MuseumEventInput[] = [
  {
    slug: "2025-first-year-above-1-5c",
    kind: "historical",
    status: "verified",
    date: "2025-01-10",
    title: { en: "2024 confirmed as first year above 1.5°C", fr: "2024, première année au-delà de 1,5 °C" },
    summary: {
      en: "Climate agencies confirmed 2024 as the warmest year on record and the first calendar year more than 1.5°C above pre-industrial levels.",
      fr: "Les agences du climat confirment que 2024 est l’année la plus chaude jamais mesurée, et la première au-delà de 1,5 °C de réchauffement.",
    },
    body: {
      en: "On 10 January 2025, the Copernicus Climate Change Service and the World Meteorological Organization confirmed that 2024 had been the warmest year on record. The WMO’s consolidated estimate put the global average surface temperature about 1.55°C above the 1850–1900 average, with a margin of uncertainty of 0.13°C. A single year above 1.5°C did not mean that the Paris Agreement limit, which refers to long-term warming over decades, had been breached. It did show how close the world had come to that threshold.",
      fr: "Le 10 janvier 2025, le service Copernicus pour le changement climatique et l’Organisation météorologique mondiale confirment que 2024 a été l’année la plus chaude jamais enregistrée. L’estimation consolidée de l’OMM situe la température moyenne mondiale en surface à environ 1,55 °C au-dessus de la moyenne 1850-1900, avec une marge d’incertitude de 0,13 °C. Une seule année au-delà de 1,5 °C ne signifie pas que la limite de l’Accord de Paris, qui porte sur le réchauffement à long terme, est franchie. Elle montre en revanche combien le monde s’est approché de ce seuil.",
    },
    domains: ["climate", "science"],
    regions: ["global"],
    confidence: "established",
    sources: [
      {
        title: "Global Climate Highlights 2024",
        publisher: "Copernicus Climate Change Service (ECMWF)",
        url: "https://climate.copernicus.eu/global-climate-highlights-2024",
        date: "2025-01-10",
        accessed: "2026-12-03",
      },
      {
        title: "WMO confirms 2024 as warmest year on record at about 1.55°C above pre-industrial level",
        publisher: "World Meteorological Organization",
        url: "https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level",
        date: "2025-01-10",
        accessed: "2026-12-03",
      },
    ],
  },
];
