import type { MuseumEventInput } from "@/schemas/event";

export const events2037: MuseumEventInput[] = [
  {
    slug: "2037-care-robots-at-home",
    kind: "speculative",
    status: "draft",
    date: "2037",
    title: { en: "Care robots help older people stay home", fr: "Des robots d’assistance pour vieillir chez soi" },
    summary: {
      en: "In this scenario, affordable home robots help older people with daily tasks, working alongside human carers rather than replacing them.",
      fr: "Dans ce scénario, des robots domestiques abordables aident les personnes âgées au quotidien, aux côtés des aidants humains et non à leur place.",
    },
    body: {
      en: "The World Health Organization projected that by 2030 one in six people worldwide would be aged 60 or over. In this imagined 2037, ageing societies adopt affordable home robots that lift, fetch, remind and call for help, guided by conversational AI descended from the chatbots of the 2020s. Rules require that a human carer remains responsible for each person. The robots ease shortages of care workers, though not everywhere. Curators in 2050 include in the exhibit the debates they raised about dignity, privacy and loneliness.",
      fr: "L’Organisation mondiale de la santé prévoyait qu’en 2030 une personne sur six dans le monde aurait 60 ans ou plus. Dans ce 2037 imaginé, des sociétés vieillissantes adoptent des robots domestiques abordables qui soulèvent, apportent des objets, rappellent les rendez-vous et appellent à l’aide, guidés par une IA conversationnelle héritière des agents des années 2020. La loi impose qu’un aidant humain reste responsable de chaque personne. Les robots atténuent le manque de soignants, mais pas partout. Les conservateurs de 2050 intègrent à l’exposition les débats qu’ils ont suscités sur la dignité, la vie privée et la solitude.",
    },
    domains: ["technology", "health", "society"],
    regions: ["global"],
    basedOn: ["2022-chatgpt-public-release", "2022-world-population-8-billion"],
    sources: [
      {
        title: "Ageing and health",
        publisher: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/ageing-and-health",
        date: "2025-10-01",
        accessed: "2026-12-03",
      },
    ],
  },
];
