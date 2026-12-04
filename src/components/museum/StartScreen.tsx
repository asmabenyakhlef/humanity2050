"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { hud } from "@/config/museum";
import { LOCALE_COOKIE, locales, type Locale } from "@/lib/i18n";

type Labels = { eyebrow: string; title: string; lede: string; begin: string; skip: string; hint: string; language: string };
type Props = { lang: Locale; labels: Labels; languages: Record<Locale, string>; onBegin: () => void; onSkip: () => void };

const remember = (lang: Locale) => {
  document.cookie = `${LOCALE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
};

/** The museum's front step: the entrance hall waits, half lit, behind a quiet welcome. */
export function StartScreen({ lang, labels, languages, onBegin, onSkip }: Props) {
  const reduce = useReducedMotion();
  const line = (step: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : hud.shift },
    animate: { opacity: 1, y: 0 },
    transition: { delay: reduce ? 0 : 0.2 + step * 0.06, duration: reduce ? hud.reducedReveal : hud.panel, ease: hud.ease },
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? hud.reducedReveal : hud.reveal * 2, ease: hud.ease }}
      className="hud-legible absolute inset-0 flex flex-col justify-between bg-void/60 p-6 sm:p-12"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-label uppercase text-fg-0">
          Humanity&nbsp;<span className="text-accent">2050</span>
        </p>
        <nav aria-label={labels.language} className="flex items-center gap-1 rounded-label border border-line-strong bg-void/60 p-1">
          {locales.map((locale) => (
            <Link
              key={locale}
              href={`/${locale}`}
              lang={locale}
              hrefLang={locale}
              aria-current={locale === lang ? "true" : undefined}
              onClick={() => remember(locale)}
              className={`flex min-h-11 items-center rounded-label px-4 font-mono text-label uppercase transition-colors ${locale === lang ? "bg-fg-0 text-void" : "text-fg-1 hover:text-fg-0"}`}
            >
              {languages[locale]}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex max-w-reading flex-col items-start gap-6">
        <motion.p {...line(0)} className="font-mono text-label uppercase text-era-history">
          {labels.eyebrow}
        </motion.p>
        <motion.h2 {...line(1)} className="font-display text-h1 font-extralight text-fg-0">
          {labels.title}
        </motion.h2>
        <motion.p {...line(2)} className="text-lede text-fg-1">
          {labels.lede}
        </motion.p>
        <motion.div {...line(3)} className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={onBegin}
            className="flex min-h-11 items-center rounded-label border border-era-history bg-void/60 px-8 font-mono text-label uppercase text-fg-0 transition-colors hover:bg-era-history-tint"
          >
            {labels.begin}
          </button>
          <button
            type="button"
            onClick={onSkip}
            className="flex min-h-11 items-center font-mono text-label uppercase text-fg-1 underline-offset-4 hover:text-fg-0 hover:underline"
          >
            {labels.skip}
          </button>
        </motion.div>
        <motion.p {...line(4)} className="font-mono text-label text-fg-1">
          {labels.hint}
        </motion.p>
      </div>
    </motion.div>
  );
}
