import type { MuseumEventInput } from "@/schemas/event";

export const events2035: MuseumEventInput[] = [
  {
    slug: "2035-lab-grown-liver-tissue",
    kind: "speculative",
    status: "draft",
    date: "2035",
    title: { en: "Liver tissue grown from a patient’s cells", fr: "Du tissu de foie cultivé en laboratoire" },
    summary: {
      en: "In this scenario, surgeons implant liver tissue grown from a patient’s own reprogrammed cells, easing the wait for donor organs.",
      fr: "Dans ce scénario, des chirurgiens implantent du tissu hépatique cultivé à partir des cellules reprogrammées du patient, allégeant l’attente de greffons.",
    },
    body: {
      en: "Since 2006, scientists have been able to reprogram adult cells into stem cells that can become many tissue types. In this imagined 2035, a hospital team grows working liver tissue from a patient’s own reprogrammed cells and implants it to support a failing liver. Because the cells are the patient’s own, the risk of rejection is lower. It is not yet a whole organ, and production remains slow and expensive. Curators in 2050 present it as the first step on a long path toward shorter transplant waiting lists.",
      fr: "Depuis 2006, les scientifiques savent reprogrammer des cellules adultes en cellules souches capables de devenir de nombreux types de tissus. Dans ce 2035 imaginé, une équipe hospitalière cultive du tissu hépatique fonctionnel à partir des cellules reprogrammées d’un patient, puis l’implante pour soutenir un foie défaillant. Comme les cellules proviennent du patient, le risque de rejet est réduit. Ce n’est pas encore un organe entier, et la production reste lente et coûteuse. Les conservateurs de 2050 y voient le premier pas d’un long chemin vers des listes d’attente de greffe plus courtes.",
    },
    domains: ["health", "science"],
    regions: ["global"],
    basedOn: ["2006-induced-pluripotent-stem-cells"],
    sources: [
      {
        title: "What are iPS cells?",
        publisher: "Center for iPS Cell Research and Application (CiRA), Kyoto University",
        url: "https://www.cira.kyoto-u.ac.jp/e/faq/faq_ips.html",
        accessed: "2026-12-03",
      },
    ],
  },
  {
    slug: "2035-half-of-new-cars-electric",
    kind: "speculative",
    status: "draft",
    date: "2035",
    title: { en: "Half of new cars are electric", fr: "La moitié des voitures neuves sont électriques" },
    summary: {
      en: "In this scenario, electric models account for half of all new cars sold worldwide over a year.",
      fr: "Dans ce scénario, les modèles électriques représentent sur une année la moitié des voitures neuves vendues dans le monde.",
    },
    body: {
      en: "In this imagined 2035, electric cars make up half of all new car sales worldwide for the first time. Cheaper batteries, wider charging networks and clean-air rules in large cities drive the shift. The 2023 COP28 call to transition away from fossil fuels in energy systems is often cited as a signal to investors. Older petrol and diesel cars still fill the roads, so emissions fall more slowly than sales suggest. Curators in 2050 also recall the questions batteries raised about mining, recycling and the people living near the mines.",
      fr: "Dans ce 2035 imaginé, les voitures électriques représentent pour la première fois la moitié des ventes de voitures neuves dans le monde. Des batteries moins chères, des réseaux de recharge plus denses et des règles sur la qualité de l’air dans les grandes villes accélèrent le mouvement. L’appel de la COP28, en 2023, à s’éloigner des énergies fossiles dans les systèmes énergétiques est souvent cité comme un signal adressé aux investisseurs. Les anciennes voitures à essence et diesel restent nombreuses, si bien que les émissions baissent plus lentement que les ventes. Les conservateurs de 2050 rappellent aussi les questions posées par les batteries : extraction minière, recyclage et sort des riverains des mines.",
    },
    domains: ["economy", "technology", "climate"],
    regions: ["global"],
    basedOn: ["2023-cop28-fossil-fuel-transition", "2015-paris-agreement"],
    sources: [
      {
        title: "Global EV Outlook 2024",
        publisher: "International Energy Agency",
        url: "https://www.iea.org/reports/global-ev-outlook-2024",
        date: "2024-04-23",
        accessed: "2026-12-03",
      },
    ],
  },
];
