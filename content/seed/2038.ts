import type { MuseumEventInput } from "@/schemas/event";

export const events2038: MuseumEventInput[] = [
  {
    slug: "2038-fusion-electricity-grid",
    kind: "speculative",
    status: "draft",
    date: "2038",
    title: { en: "Fusion electricity reaches a public grid", fr: "L’électricité de fusion rejoint un réseau public" },
    summary: {
      en: "In this scenario, a pilot fusion plant delivers sustained electricity to a public grid for the first time.",
      fr: "Dans ce scénario, une centrale pilote à fusion fournit pour la première fois une électricité continue à un réseau public.",
    },
    body: {
      en: "In this imagined 2038, a pilot fusion plant supplies electricity to a public grid for several continuous weeks. The achievement draws on decades of international research, including the ITER project in southern France. The output is small and the costs remain high, but the milestone moves fusion from experiment to engineering. Curators in 2050 present it as a beginning, not as the answer to the energy transition.",
      fr: "Dans ce 2038 imaginé, une centrale pilote à fusion alimente un réseau public pendant plusieurs semaines consécutives. Cette réussite s’appuie sur des décennies de recherche internationale, dont le projet ITER dans le sud de la France. La production reste modeste et les coûts élevés, mais l’étape fait passer la fusion de l’expérience à l’ingénierie. Les conservateurs de 2050 la présentent comme un commencement, non comme la réponse à la transition énergétique.",
    },
    domains: ["science", "technology"],
    regions: ["global"],
    basedOn: ["2022-nif-fusion-ignition"],
    sources: [
      { title: "ITER — the way to new energy", publisher: "ITER Organization", url: "https://www.iter.org/", accessed: "2026-12-03" },
      {
        title: "A shot for the ages: Fusion ignition breakthrough hailed as ‘one of the most impressive scientific feats of the 21st century’",
        publisher: "Lawrence Livermore National Laboratory",
        url: "https://www.llnl.gov/article/49301/lawrence-livermore-national-laboratory-achieves-fusion-ignition",
        date: "2022-12-14",
        accessed: "2026-12-03",
      },
    ],
  },
];
