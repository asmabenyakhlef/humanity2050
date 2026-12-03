import type { Dictionary } from "@/server/dictionaries";

/** Colophon: museum mark, one line on the project, then credits as a museum label. */
export function SiteFooter({ dict }: { dict: Dictionary }) {
  const t = dict.footer;
  return (
    <footer className="border-t border-line">
      <div className="shell grid gap-6 py-10 sm:grid-cols-12 sm:gap-8">
        <p className="font-mono text-label uppercase text-fg-1 sm:col-span-4">{t.rights}</p>
        <div className="flex flex-col gap-3 sm:col-span-8 sm:items-end sm:text-right">
          <p className="max-w-reading text-balance text-fg-1">{t.project}</p>
          <p className="max-w-reading text-balance font-mono text-label text-fg-2">{t.credits}</p>
        </div>
      </div>
    </footer>
  );
}
