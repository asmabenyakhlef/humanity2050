"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LOCALE_COOKIE, localeNames, locales, switchLocalePath, type Locale } from "@/lib/i18n";

/**
 * Links to the same page in each locale and remembers the choice for future "/" visits.
 * The query string (e.g. /archive?q=…&era=…) and hash are carried over at click time; without JS the
 * plain path link still works. Reading location on click avoids useSearchParams, which would force a
 * Suspense boundary around the whole header under Cache Components.
 */
export function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <ul aria-label={label} className="flex items-center font-mono text-label uppercase">
      {locales.map((locale) => {
        const href = switchLocalePath(pathname, locale);
        return (
          <li key={locale}>
            <Link
              href={href}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === lang ? "true" : undefined}
              onClick={(event) => {
                document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
                const { search, hash } = window.location;
                if (search || hash) {
                  event.preventDefault();
                  router.push(`${href}${search}${hash}`);
                }
              }}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-fg-2 transition-colors hover:text-fg-0 aria-[current=true]:text-accent aria-[current=true]:underline aria-[current=true]:underline-offset-6"
            >
              <span aria-hidden>{locale}</span>
              <span className="sr-only">{localeNames[locale]}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
