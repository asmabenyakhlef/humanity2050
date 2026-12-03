import Link from "next/link";
import { eraDot } from "@/lib/era";
import type { EventKind } from "@/schemas/event";

export type FilterItem = { key: string; href: string; label: string; current: boolean; count?: number; era?: EventKind };

/** Labelled list of filter links (plain links: works without JS); the active one is marked aria-current. */
export function FilterList({ id, title, items }: { id: string; title: string; items: FilterItem[] }) {
  return (
    <nav aria-labelledby={id}>
      <h3 id={id} className="font-mono text-label uppercase text-fg-2">{title}</h3>
      <ul className="mt-3 flex flex-col gap-1">
        {items.map((item) => (
          <li key={item.key}>
            <Link
              href={item.href}
              aria-current={item.current}
              scroll={false}
              className="flex min-h-10 items-center justify-between gap-3 rounded-label px-3 text-sm text-fg-1 transition-colors hover:bg-accent-tint hover:text-accent aria-[current=true]:bg-accent-tint aria-[current=true]:text-accent"
            >
              <span className="flex items-center gap-3">
                {item.era && <span aria-hidden className={`size-2 rounded-full ${eraDot[item.era]}`} />}
                {item.label}
              </span>
              {item.count !== undefined && <span className="font-mono text-label tabular-nums text-fg-2">{item.count}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
