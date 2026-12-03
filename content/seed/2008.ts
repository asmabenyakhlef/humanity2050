import type { MuseumEventInput } from "@/schemas/event";

export const events2008: MuseumEventInput[] = [
  {
    slug: "2008-lehman-brothers-bankruptcy",
    kind: "historical",
    status: "verified",
    date: "2008-09-15",
    title: { en: "Lehman Brothers files for bankruptcy", fr: "Lehman Brothers se déclare en faillite" },
    summary: {
      en: "The US investment bank Lehman Brothers filed for bankruptcy, a turning point in the global financial crisis.",
      fr: "La banque d’investissement américaine Lehman Brothers dépose le bilan, un tournant de la crise financière mondiale.",
    },
    body: {
      en: "On 15 September 2008, Lehman Brothers, one of the largest investment banks in the United States, filed for bankruptcy. Its collapse followed mounting losses linked to the housing market and froze confidence between financial institutions worldwide. Governments and central banks responded with emergency support on a scale rarely seen before. The crisis reshaped financial regulation and left a lasting mark on employment, public debt and trust in institutions.",
      fr: "Le 15 septembre 2008, Lehman Brothers, l’une des plus grandes banques d’investissement des États-Unis, se déclare en faillite. Son effondrement suit des pertes croissantes liées au marché immobilier et gèle la confiance entre institutions financières dans le monde entier. Gouvernements et banques centrales répondent par des aides d’urgence d’une ampleur rarement vue. La crise transforme la régulation financière et marque durablement l’emploi, la dette publique et la confiance envers les institutions.",
    },
    domains: ["economy"],
    regions: ["US", "global"],
    confidence: "established",
    sources: [
      {
        title: "Support for Specific Institutions",
        publisher: "Federal Reserve History",
        url: "https://www.federalreservehistory.org/essays/support-for-specific-institutions",
        accessed: "2026-12-03",
      },
      {
        title: "79th Annual Report, 2008/09",
        publisher: "Bank for International Settlements",
        url: "https://www.bis.org/publ/arpdf/ar2009e.htm",
        date: "2009",
        accessed: "2026-12-03",
      },
    ],
  },
];
