import type { MuseumEventInput } from "@/schemas/event";

export const events2046: MuseumEventInput[] = [
  {
    slug: "2046-assembly-for-future-generations",
    kind: "speculative",
    status: "draft",
    date: "2046",
    title: { en: "A global assembly speaks for future generations", fr: "Une assemblée mondiale pour les générations futures" },
    summary: {
      en: "In this scenario, a global citizens’ assembly chosen by lot advises the United Nations on decisions affecting people not yet born.",
      fr: "Dans ce scénario, une assemblée citoyenne mondiale tirée au sort conseille les Nations unies sur les décisions qui engagent les générations à naître.",
    },
    body: {
      en: "By 2022 the world counted eight billion people, and the Paris Agreement already referred to fairness between generations. In this imagined 2046, a global citizens’ assembly of one thousand people, chosen by lot across all regions, begins advising the United Nations on long-term decisions about climate, technology and the oceans. Its recommendations are not binding, but governments must answer them publicly. Curators in 2050 present the assembly as an experiment still under way: an attempt to give the future a seat at the table.",
      fr: "En 2022, la planète comptait huit milliards d’habitants, et l’Accord de Paris évoquait déjà l’équité entre les générations. Dans ce 2046 imaginé, une assemblée citoyenne mondiale de mille personnes, tirées au sort dans toutes les régions, commence à conseiller les Nations unies sur les décisions de long terme concernant le climat, les technologies et les océans. Ses recommandations ne sont pas contraignantes, mais les gouvernements doivent y répondre publiquement. Les conservateurs de 2050 présentent l’assemblée comme une expérience toujours en cours : une tentative de donner une place à l’avenir autour de la table.",
    },
    domains: ["politics", "society"],
    regions: ["global"],
    basedOn: ["2022-world-population-8-billion", "2015-paris-agreement"],
    sources: [
      {
        title: "Paris Agreement (Chapter XXVII-7.d)",
        publisher: "United Nations Treaty Collection",
        url: "https://treaties.un.org/Pages/ViewDetails.aspx?src=TREATY&mtdsg_no=XXVII-7-d&chapter=27",
        accessed: "2026-12-03",
      },
      {
        title: "As the world’s population hits 8 billion people, UN calls for solidarity in advancing sustainable development for all",
        publisher: "United Nations Population Fund (UNFPA)",
        url: "https://www.unfpa.org/press/world%E2%80%99s-population-hits-8-billion-people-un-calls-solidarity-advancing-sustainable",
        date: "2022-11-14",
        accessed: "2026-12-03",
      },
    ],
  },
];
