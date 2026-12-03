import type { MuseumEventInput } from "@/schemas/event";

export const events2018: MuseumEventInput[] = [
  {
    slug: "2018-waymo-one-robotaxi-service",
    kind: "historical",
    status: "verified",
    date: "2018-12-05",
    title: { en: "A commercial self-driving taxi service opens", fr: "Ouverture d’un service commercial de taxis autonomes" },
    summary: {
      en: "Waymo launched Waymo One, a commercial self-driving ride service, for a limited group of riders around Phoenix, Arizona.",
      fr: "Waymo lance Waymo One, un service commercial de trajets en voiture autonome, pour un groupe restreint d’usagers autour de Phoenix, en Arizona.",
    },
    body: {
      en: "On 5 December 2018, the company Waymo launched Waymo One, a commercial self-driving ride service in the Phoenix area of Arizona. It began in the suburbs of Chandler, Tempe, Mesa and Gilbert, open at first only to members of an early rider programme, and trained test drivers stayed behind the wheel. Its reach was modest, yet it marked a shift from testing self-driving cars to selling rides in them to the public. It became an early reference for robotic vehicles operating in ordinary city traffic.",
      fr: "Le 5 décembre 2018, l’entreprise Waymo lance Waymo One, un service commercial de trajets en voiture autonome dans la région de Phoenix, en Arizona. Il démarre dans les banlieues de Chandler, Tempe, Mesa et Gilbert, ouvert d’abord aux seuls membres d’un programme d’usagers pionniers, avec des conducteurs d’essai formés toujours présents au volant. Sa portée est modeste, mais il marque le passage des essais de voitures autonomes à la vente de trajets au public. Il devient une référence précoce pour les véhicules robotisés circulant dans un trafic urbain ordinaire.",
    },
    domains: ["technology", "economy"],
    regions: ["US"],
    confidence: "established",
    sources: [
      {
        title: "Waymo One: The next step on our self-driving journey",
        publisher: "Waymo",
        url: "https://waymo.com/blog/2018/12/waymo-one-next-step-on-our-self-driving",
        date: "2018-12-05",
        accessed: "2026-12-03",
      },
      {
        title: "Waymo launches self-driving car service Waymo One",
        publisher: "TechCrunch",
        url: "https://techcrunch.com/2018/12/05/waymo-launches-self-driving-car-service-waymo-one",
        date: "2018-12-05",
        accessed: "2026-12-03",
      },
    ],
  },
];
