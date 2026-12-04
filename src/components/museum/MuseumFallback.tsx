import type { MuseumExhibit } from "@/lib/corridor";

type Props = { exhibits: MuseumExhibit[]; intro: string; sources: string };

export function MuseumFallback({ exhibits, intro, sources }: Props) {
  return (
    <div className="hud-safe mx-auto flex h-full max-w-reading flex-col gap-10 overflow-y-auto">
      <p className="text-lede text-fg-1">{intro}</p>
      <ol className="flex flex-col gap-2">
        {exhibits.map((exhibit) => (
          <li key={exhibit.slug}>
            <details className="group border-b border-line">
              <summary className="flex min-h-11 cursor-pointer items-baseline gap-6 py-3 hover:text-fg-0">
                <span className={`font-mono tabular-nums ${exhibit.kind === "historical" ? "text-era-history" : "text-era-future"}`}>
                  {exhibit.label}
                </span>
                <span className="font-display text-h3 font-light text-fg-0">{exhibit.title}</span>
              </summary>
              <div className="flex flex-col gap-4 pb-8 text-body text-fg-1">
                <p className="text-lede text-fg-0">{exhibit.summary}</p>
                {exhibit.body.split(/\n{2,}/).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                <h3 className="font-mono text-label uppercase text-fg-2">{sources}</h3>
                <ul className="flex flex-col gap-2">
                  {exhibit.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noreferrer" className="text-fg-0 underline decoration-line-strong underline-offset-4">
                        {source.title}
                      </a>
                      <span className="block font-mono text-label text-fg-2">{source.publisher}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
