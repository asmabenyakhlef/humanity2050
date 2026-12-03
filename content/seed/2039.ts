import type { MuseumEventInput } from "@/schemas/event";

export const events2039: MuseumEventInput[] = [
  {
    slug: "2039-translation-for-every-language",
    kind: "speculative",
    status: "draft",
    date: "2039",
    title: { en: "Machine translation reaches every living language", fr: "La traduction automatique pour toutes les langues vivantes" },
    summary: {
      en: "In this scenario, speech and text translation tools cover every living language, built together with the communities that speak them.",
      fr: "Dans ce scénario, des outils de traduction orale et écrite couvrent toutes les langues vivantes, conçus avec les communautés qui les parlent.",
    },
    body: {
      en: "The large language models of the 2020s translated well between widely used languages but poorly for thousands of others with little written text. In this imagined 2039, a coalition of universities, public broadcasters and speaker communities completes open translation tools for every living language, including many that are mostly spoken. Communities decide how their recordings are used. Courts, clinics and classrooms gain interpreters on demand. Curators in 2050 note that the tools did not save every language, but gave many speakers new reasons to use their own.",
      fr: "Les grands modèles de langage des années 2020 traduisaient bien entre langues très répandues, mais mal pour des milliers d’autres disposant de peu de textes écrits. Dans ce 2039 imaginé, une coalition d’universités, de médias publics et de communautés de locuteurs achève des outils de traduction ouverts pour toutes les langues vivantes, dont beaucoup sont surtout orales. Les communautés décident de l’usage de leurs enregistrements. Tribunaux, centres de santé et écoles disposent d’interprètes à la demande. Les conservateurs de 2050 notent que ces outils n’ont pas sauvé toutes les langues, mais ont donné à de nombreux locuteurs de nouvelles raisons de parler la leur.",
    },
    domains: ["technology", "culture"],
    regions: ["global"],
    basedOn: ["2022-chatgpt-public-release", "2016-alphago-defeats-lee-sedol"],
    sources: [
      {
        title: "Introducing ChatGPT",
        publisher: "OpenAI",
        url: "https://openai.com/index/chatgpt/",
        date: "2022-11-30",
        accessed: "2026-12-03",
      },
    ],
  },
];
