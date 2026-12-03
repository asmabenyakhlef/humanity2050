import type { MuseumEventInput } from "@/schemas/event";

export const events2007: MuseumEventInput[] = [
  {
    slug: "2007-iphone-goes-on-sale",
    kind: "historical",
    status: "verified",
    date: "2007-06-29",
    title: { en: "The iPhone goes on sale", fr: "L’iPhone arrive en magasin" },
    summary: {
      en: "Apple’s iPhone, a phone controlled mainly through a touchscreen and offering full web browsing, went on sale in the United States.",
      fr: "L’iPhone d’Apple, un téléphone piloté surtout par écran tactile et doté d’un véritable navigateur web, est mis en vente aux États-Unis.",
    },
    body: {
      en: "Apple introduced the iPhone on 9 January 2007 and put it on sale in the United States on 29 June. The company presented it as three devices in one: a mobile phone, a music player with touch controls and an internet communicator. It was not the first smartphone, but its large touchscreen and full web browser set a template that many later phones followed. Handheld, always-connected computers went on to change how people find news, maps, work and each other.",
      fr: "Apple présente l’iPhone le 9 janvier 2007 et le met en vente aux États-Unis le 29 juin. L’entreprise le décrit comme trois appareils en un : un téléphone mobile, un baladeur musical à commandes tactiles et un outil de communication sur Internet. Ce n’est pas le premier smartphone, mais son grand écran tactile et son navigateur web complet fixent un modèle que suivront de nombreux téléphones. Ces ordinateurs de poche toujours connectés changent ensuite la manière dont chacun accède à l’information, aux cartes, au travail et aux autres.",
    },
    domains: ["technology", "society"],
    regions: ["US", "global"],
    confidence: "established",
    sources: [
      {
        title: "Apple Reinvents the Phone with iPhone",
        publisher: "Apple Newsroom",
        url: "https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/",
        date: "2007-01-09",
        accessed: "2026-12-03",
      },
      {
        title: "iPhone Premieres This Friday Night at Apple Retail Stores",
        publisher: "Apple Newsroom",
        url: "https://www.apple.com/newsroom/2007/06/28iPhone-Premieres-This-Friday-Night-at-Apple-Retail-Stores/",
        date: "2007-06-28",
        accessed: "2026-12-03",
      },
    ],
  },
];
