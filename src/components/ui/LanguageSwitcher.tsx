"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, localeNames, locales, switchLocalePath, type Locale } from "@/lib/i18n";

/** Links to the same page in each locale and remembers the choice for future "/" visits. */
export function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();

  return (
    <ul aria-label={label} className="flex items-center font-mono text-label uppercase">
      {locales.map((locale) => (
        <li key={locale}>
          <Link
            href={switchLocalePath(pathname, locale)}
            hrefLang={locale}
            lang={locale}
            aria-current={locale === lang ? "true" : undefined}
            onClick={() => {
              document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
            }}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-fg-2 transition-colors hover:text-fg-0 aria-[current=true]:text-fg-0 aria-[current=true]:underline aria-[current=true]:underline-offset-6"
          >
            <span aria-hidden>{locale}</span>
            <span className="sr-only">{localeNames[locale]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
