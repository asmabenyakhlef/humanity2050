import type { MuseumEventInput } from "@/schemas/event";

export const events2031: MuseumEventInput[] = [
  {
    slug: "2031-driverless-rural-shuttles",
    kind: "speculative",
    status: "draft",
    date: "2031",
    title: { en: "Driverless shuttles reconnect rural towns", fr: "Des navettes autonomes relient à nouveau les villages" },
    summary: {
      en: "In this scenario, small self-driving shuttles restore daily public transport to rural areas that had lost their bus lines.",
      fr: "Dans ce scénario, de petites navettes autonomes rétablissent des transports publics quotidiens dans des campagnes privées de lignes de bus.",
    },
    body: {
      en: "In this imagined 2031, regional authorities in several countries deploy small electric shuttles that drive themselves along fixed rural routes, watched over by remote supervisors instead of onboard drivers. Villages that had lost their bus lines regain hourly links to clinics, schools and train stations. The technology grows out of the commercial robotaxi services launched in cities from 2018, but this scenario moves the benefit from busy centres to places with few riders. Exhibits in 2050 also recall the debates over jobs, safety records and remote monitoring.",
      fr: "Dans ce 2031 imaginé, des autorités régionales de plusieurs pays déploient de petites navettes électriques qui circulent seules sur des itinéraires ruraux fixes, surveillées à distance plutôt que conduites à bord. Des villages privés de bus retrouvent des liaisons toutes les heures vers les centres de santé, les écoles et les gares. La technologie découle des services commerciaux de robotaxis lancés en ville à partir de 2018, mais ce scénario déplace le bénéfice des centres animés vers des lieux peu fréquentés. Les expositions de 2050 rappellent aussi les débats sur l’emploi, la sécurité et la surveillance à distance.",
    },
    domains: ["technology", "society"],
    regions: ["global"],
    basedOn: ["2018-waymo-one-robotaxi-service"],
    sources: [
      {
        title: "Waymo One: The next step on our self-driving journey",
        publisher: "Waymo",
        url: "https://waymo.com/blog/2018/12/waymo-one-next-step-on-our-self-driving",
        date: "2018-12-05",
        accessed: "2026-12-03",
      },
    ],
  },
];
