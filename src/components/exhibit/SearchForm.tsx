import Form from "next/form";
import type { Locale } from "@/lib/i18n";
import type { Dictionary } from "@/server/dictionaries";

type SearchFormProps = {
  lang: Locale;
  dict: Dictionary;
  defaultValue?: string;
  id?: string;
  /** Active archive filters, kept across a new search. */
  keep?: { era?: string; domain?: string };
};

/** GET form to the archive: works without JS, client-side navigation with it. */
export function SearchForm({ lang, dict, defaultValue, id = "search", keep }: SearchFormProps) {
  return (
    <Form action={`/${lang}/archive`} role="search" className="w-full max-w-xl">
      <label htmlFor={id} className="font-mono text-label uppercase text-fg-1">
        {dict.search.label}
      </label>
      <div className="mt-2 flex items-center gap-3 border-b border-line-strong transition-colors focus-within:border-accent">
        <input
          id={id}
          name="q"
          type="search"
          defaultValue={defaultValue}
          placeholder={dict.search.placeholder}
          className="min-h-12 w-full min-w-0 bg-transparent text-lede text-fg-0 outline-none placeholder:text-fg-2"
        />
        {keep?.era && <input type="hidden" name="era" value={keep.era} />}
        {keep?.domain && <input type="hidden" name="domain" value={keep.domain} />}
        <button
          type="submit"
          className="inline-flex min-h-12 shrink-0 items-center font-mono text-label uppercase text-fg-0 transition-colors hover:text-accent"
        >
          {dict.search.submit} <span aria-hidden>&nbsp;→</span>
        </button>
      </div>
    </Form>
  );
}
