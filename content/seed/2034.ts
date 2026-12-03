import type { MuseumEventInput } from "@/schemas/event";

export const events2034: MuseumEventInput[] = [
  {
    slug: "2034-vaccine-within-100-days",
    kind: "speculative",
    status: "draft",
    date: "2034",
    title: { en: "A vaccine within 100 days of a virus", fr: "Un vaccin en 100 jours contre un virus" },
    summary: {
      en: "In this scenario, a vaccine against a newly detected virus is authorised within 100 days, before the outbreak can spread worldwide.",
      fr: "Dans ce scénario, un vaccin contre un virus tout juste identifié est autorisé en moins de 100 jours, avant que l’épidémie ne gagne le monde.",
    },
    body: {
      en: "During the COVID-19 pandemic, the first vaccines took about a year to arrive, by which time the virus had spread around the world. The coalition CEPI later set out its 100 Days Mission: safe, effective vaccines within 100 days of identifying a new pandemic threat. In this imagined 2034, a new respiratory virus is detected and a vaccine, designed with AI-predicted protein structures and produced on regional platforms, is authorised on day 97. The outbreak stays limited to a few countries. From 2050, the episode stands as proof that preparing between crises paid off.",
      fr: "Pendant la pandémie de COVID-19, il a fallu environ un an pour disposer des premiers vaccins, alors que le virus avait déjà fait le tour du monde. La coalition CEPI s’est ensuite fixé sa « mission 100 jours » : des vaccins sûrs et efficaces dans les 100 jours suivant l’identification d’une nouvelle menace pandémique. Dans ce 2034 imaginé, un nouveau virus respiratoire est détecté, et un vaccin conçu à l’aide de structures de protéines prédites par l’IA, puis produit sur des plateformes régionales, est autorisé au 97e jour. L’épidémie reste cantonnée à quelques pays. Depuis 2050, l’épisode prouve que se préparer entre deux crises a porté ses fruits.",
    },
    domains: ["health", "science"],
    regions: ["global"],
    basedOn: ["2020-covid-19-pandemic", "2024-nobel-protein-structure-ai"],
    sources: [
      {
        title: "The 100 Days Mission",
        publisher: "CEPI (Coalition for Epidemic Preparedness Innovations)",
        url: "https://cepi.net/cepi-20-and-100-days-mission",
        accessed: "2026-12-03",
      },
    ],
  },
];
