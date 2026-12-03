"use client";

import Link from "next/link";
import type { KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { setActiveNode, useActiveNode } from "@/scenes/activeNode";
import type { TimelineNode } from "@/server/queries/events";

type Props = { nodes: TimelineNode[]; lang: Locale; label: string; hint: string; speculative: string };

/**
 * HTML twin of the 3D nodes: real links (keyboard, screen readers, no-WebGL). Hover/focus here
 * highlights the 3D node and vice versa. ← → move between markers.
 */
export function TimelineNodeLinks({ nodes, lang, label, hint, speculative }: Props) {
  const active = useActiveNode();

  const onKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const links = [...event.currentTarget.querySelectorAll("a")];
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    const next = links[index + (event.key === "ArrowRight" ? 1 : -1)];
    if (next) {
      event.preventDefault();
      next.focus();
    }
  };

  return (
    <nav aria-label={label} className="flex flex-col gap-3">
      <p className="font-mono text-label uppercase text-fg-2">{hint}</p>
      <ol onKeyDown={onKeyDown} className="flex flex-wrap gap-1.5">
        {nodes.map((node) => {
          const historical = node.kind === "historical";
          return (
            <li key={node.slug}>
              <Link
                href={`/${lang}/event/${node.slug}`}
                data-active={active === node.slug || undefined}
                onMouseEnter={() => setActiveNode(node.slug)}
                onMouseLeave={() => setActiveNode(null)}
                onFocus={() => setActiveNode(node.slug)}
                onBlur={() => setActiveNode(null)}
                className={`glass glass-interactive inline-flex min-h-11 items-center gap-2 px-3 font-mono text-label tabular-nums data-active:border-accent data-active:text-fg-0 ${
                  historical ? "text-era-history" : "border-dashed text-era-future"
                }`}
              >
                <span aria-hidden className={`size-1.5 rounded-full ${historical ? "bg-era-history" : "border border-era-future"}`} />
                {node.label}
                <span className="sr-only">
                  {" "}— {node.title}
                  {!historical && ` (${speculative})`}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
