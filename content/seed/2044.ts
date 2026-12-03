import type { MuseumEventInput } from "@/schemas/event";

export const events2044: MuseumEventInput[] = [
  {
    slug: "2044-possible-sign-of-life-on-exoplanet",
    kind: "speculative",
    status: "draft",
    date: "2044",
    title: { en: "A possible sign of life on an exoplanet", fr: "Un possible signe de vie sur une exoplanète" },
    summary: {
      en: "In this scenario, a space telescope detects a chemical pattern on an Earth-like exoplanet that could indicate life, prompting years of checks.",
      fr: "Dans ce scénario, un télescope spatial détecte sur une exoplanète semblable à la Terre une signature chimique qui pourrait trahir la vie.",
    },
    body: {
      en: "NASA planned its Habitable Worlds Observatory as the first telescope designed specifically to search for signs of life on planets orbiting other stars. In this imagined 2044, a telescope of that kind finds oxygen and methane together in the atmosphere of a rocky planet in its star’s habitable zone, a combination that is hard to sustain without biology. Astronomers stress that it is a candidate, not a discovery, and years of observations follow. Curators in 2050 place it in a line of instruments, from the Webb telescope onward, that changed what we could see.",
      fr: "La NASA concevait son Habitable Worlds Observatory comme le premier télescope pensé spécifiquement pour chercher des signes de vie sur des planètes en orbite autour d’autres étoiles. Dans ce 2044 imaginé, un télescope de ce type détecte à la fois de l’oxygène et du méthane dans l’atmosphère d’une planète rocheuse située dans la zone habitable de son étoile, une combinaison difficile à maintenir sans vie. Les astronomes insistent : c’est une piste, pas une découverte, et des années d’observations suivent. Les conservateurs de 2050 l’inscrivent dans une lignée d’instruments, depuis le télescope Webb, qui ont changé ce que nous pouvions voir.",
    },
    domains: ["space", "science"],
    regions: ["global"],
    basedOn: ["2021-james-webb-launch", "2019-first-black-hole-image"],
    sources: [
      {
        title: "Habitable Worlds Observatory",
        publisher: "NASA Science",
        url: "https://science.nasa.gov/astrophysics/programs/habitable-worlds-observatory/",
        accessed: "2026-12-03",
      },
    ],
  },
];
