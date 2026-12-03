import "server-only";
import type { Locale } from "@/lib/i18n";
import type frJson from "@/dictionaries/fr.json";
import type enJson from "@/dictionaries/en.json";

export type Dictionary = typeof frJson;

// Compile-time guard: en.json must have exactly the same keys as fr.json (the default locale).
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
type Assert<T extends true> = T;
export type EnMatchesFr = Assert<Same<typeof enJson, Dictionary>>;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import("@/dictionaries/fr.json").then((m) => m.default),
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
};

export const getDictionary = (lang: Locale): Promise<Dictionary> => dictionaries[lang]();
