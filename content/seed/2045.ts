import type { MuseumEventInput } from "@/schemas/event";

export const events2045: MuseumEventInput[] = [
  {
    slug: "2045-a-third-of-the-ocean-protected",
    kind: "speculative",
    status: "draft",
    date: "2045",
    title: { en: "A third of the ocean is protected", fr: "Un tiers de l’océan sous protection" },
    summary: {
      en: "In this scenario, protected areas cover a third of the global ocean, including large reserves beyond national waters.",
      fr: "Dans ce scénario, les aires protégées couvrent un tiers de l’océan mondial, dont de vastes réserves au-delà des eaux nationales.",
    },
    body: {
      en: "In 2022, governments agreed to conserve at least 30 per cent of land, inland waters, coastal areas and oceans by 2030. In this imagined 2045, after the target is missed at sea in 2030, a second effort brings protected areas to a third of the global ocean, including networks of reserves beyond national borders. Satellites and autonomous vessels monitor fishing in real time. Fish populations recover in some regions, while warming waters keep stressing coral reefs. From 2050, curators show the effort as unfinished but real.",
      fr: "En 2022, les gouvernements se sont engagés à conserver au moins 30 % des terres, des eaux intérieures, des zones côtières et des océans d’ici 2030. Dans ce 2045 imaginé, après un objectif manqué en mer en 2030, un nouvel effort porte les aires protégées à un tiers de l’océan mondial, dont des réseaux de réserves au-delà des frontières nationales. Satellites et navires autonomes surveillent la pêche en temps réel. Les populations de poissons se reconstituent dans certaines régions, tandis que le réchauffement des eaux continue d’éprouver les récifs coralliens. Vu de 2050, l’effort reste inachevé, mais bien réel.",
    },
    domains: ["climate", "politics"],
    regions: ["global"],
    basedOn: ["2022-kunming-montreal-biodiversity-framework"],
    sources: [
      {
        title: "2030 Targets (with Guidance Notes) — Kunming-Montreal Global Biodiversity Framework",
        publisher: "Convention on Biological Diversity",
        url: "https://www.cbd.int/gbf/targets",
        accessed: "2026-12-03",
      },
    ],
  },
];
