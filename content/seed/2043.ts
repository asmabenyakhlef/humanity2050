import type { MuseumEventInput } from "@/schemas/event";

export const events2043: MuseumEventInput[] = [
  {
    slug: "2043-robots-build-lunar-habitat",
    kind: "speculative",
    status: "draft",
    date: "2043",
    title: { en: "Robots build a habitat on the Moon", fr: "Des robots construisent un habitat lunaire" },
    summary: {
      en: "In this scenario, autonomous robots build a shielded habitat from lunar soil before the astronauts who will live in it arrive.",
      fr: "Dans ce scénario, des robots autonomes bâtissent un habitat protégé avec le sol lunaire avant l’arrivée des astronautes qui l’occuperont.",
    },
    body: {
      en: "In this imagined 2043, a team of autonomous robots spends months near the Moon’s south pole, digging, fusing lunar soil into bricks and assembling a shielded habitat. Controllers on Earth set goals, and the machines plan their own moves, extending the autonomy first tested by Ingenuity on Mars. Astronauts arrive only once the shelter is pressurised and tested. Curators in 2050 present it as a change in who goes first: on the Moon, robots became the builders and humans the guests.",
      fr: "Dans ce 2043 imaginé, une équipe de robots autonomes passe des mois près du pôle Sud de la Lune à creuser, à fondre le sol lunaire en briques et à assembler un habitat protégé. Depuis la Terre, les opérateurs fixent des objectifs, et les machines planifient elles-mêmes leurs mouvements, dans le prolongement de l’autonomie testée par Ingenuity sur Mars. Les astronautes n’arrivent qu’une fois l’abri pressurisé et éprouvé. Les conservateurs de 2050 y voient un changement dans l’ordre d’arrivée : sur la Lune, les robots sont devenus les bâtisseurs, et les humains les invités.",
    },
    domains: ["space", "technology"],
    regions: ["global"],
    basedOn: ["2021-ingenuity-first-flight-on-mars"],
    sources: [
      {
        title: "Moon to Mars — NASA’s Artemis Program",
        publisher: "NASA",
        url: "https://www.nasa.gov/humans-in-space/artemis/",
        accessed: "2026-12-03",
      },
    ],
  },
];
