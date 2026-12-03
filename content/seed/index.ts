/**
 * Seed content. Historical records are `verified` only after the humanity-content checklist
 * (≥ 2 confirmed sources); speculative records stay `draft` and link to history via `basedOn`.
 * Read by src/server/queries (validated with Zod) and later by `npm run seed`.
 */
import type { ExhibitionInput } from "@/schemas/exhibition";
import { events2006 } from "./2006";
import { events2007 } from "./2007";
import { events2008 } from "./2008";
import { events2012 } from "./2012";
import { events2015 } from "./2015";
import { events2016 } from "./2016";
import { events2018 } from "./2018";
import { events2019 } from "./2019";
import { events2020 } from "./2020";
import { events2021 } from "./2021";
import { events2022 } from "./2022";
import { events2023 } from "./2023";
import { events2024 } from "./2024";
import { events2025 } from "./2025";
import { events2029 } from "./2029";
import { events2030 } from "./2030";
import { events2031 } from "./2031";
import { events2032 } from "./2032";
import { events2033 } from "./2033";
import { events2034 } from "./2034";
import { events2035 } from "./2035";
import { events2036 } from "./2036";
import { events2037 } from "./2037";
import { events2038 } from "./2038";
import { events2039 } from "./2039";
import { events2040 } from "./2040";
import { events2041 } from "./2041";
import { events2043 } from "./2043";
import { events2044 } from "./2044";
import { events2045 } from "./2045";
import { events2046 } from "./2046";
import { themeExhibitions } from "./themes";

export { tourStops } from "./tour";

export const seedEvents = [
  ...events2006, ...events2007, ...events2008, ...events2012, ...events2015, ...events2016,
  ...events2018, ...events2019, ...events2020, ...events2021, ...events2022, ...events2023,
  ...events2024, ...events2025, ...events2029, ...events2030, ...events2031, ...events2032,
  ...events2033, ...events2034, ...events2035, ...events2036, ...events2037, ...events2038,
  ...events2039, ...events2040, ...events2041, ...events2043, ...events2044, ...events2045,
  ...events2046,
];

export const featuredSlugs = [
  "2019-first-black-hole-image",
  "2012-crispr-cas9-gene-editing",
  "2038-fusion-electricity-grid",
];

export const seedExhibitions: ExhibitionInput[] = [
  ...themeExhibitions,
  {
    slug: "signals-from-the-deep-sky",
    type: "temporary",
    status: "planned",
    title: { en: "Signals from the deep sky", fr: "Signaux du ciel profond" },
    summary: {
      en: "How new instruments changed what we can see of the universe, from a black hole’s shadow to a crewed landing on Mars.",
      fr: "Comment de nouveaux instruments ont changé notre regard sur l’Univers, de l’ombre d’un trou noir à un atterrissage habité sur Mars.",
    },
    eventSlugs: ["2019-first-black-hole-image", "2021-james-webb-launch", "2041-first-crewed-mars-landing"],
  },
  {
    slug: "living-with-a-warming-world",
    type: "temporary",
    status: "planned",
    title: { en: "Living with a warming world", fr: "Vivre dans un monde qui se réchauffe" },
    summary: {
      en: "Agreements, targets and imagined breakthroughs: how societies tried to keep a changing planet habitable.",
      fr: "Accords, objectifs et percées imaginées : comment les sociétés ont tenté de garder habitable une planète qui change.",
    },
    eventSlugs: ["2015-paris-agreement", "2030-thirty-by-thirty-census", "2038-fusion-electricity-grid"],
  },
  {
    slug: "fragile-systems",
    type: "temporary",
    status: "planned",
    title: { en: "Fragile systems", fr: "Systèmes fragiles" },
    summary: {
      en: "A financial collapse, a pandemic and a gene editor: moments when connected systems showed both their limits and their power.",
      fr: "Un effondrement financier, une pandémie, un outil d’édition génétique : quand des systèmes interconnectés ont montré leurs limites et leur puissance.",
    },
    eventSlugs: ["2008-lehman-brothers-bankruptcy", "2020-covid-19-pandemic", "2012-crispr-cas9-gene-editing"],
  },
];
