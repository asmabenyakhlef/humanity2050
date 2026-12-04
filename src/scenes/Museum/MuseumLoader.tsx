"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { MuseumFallback } from "@/components/museum/MuseumFallback";
import { detectWebGL } from "@/lib/webgl";
import type { MuseumProps } from "./Museum";

const Museum = dynamic(() => import("./Museum").then((m) => m.Museum), { ssr: false, loading: () => null });

const subscribe = () => () => {};

export function MuseumLoader(props: MuseumProps) {
  const webgl = useSyncExternalStore<boolean | null>(subscribe, detectWebGL, () => null);

  return (
    <main className="fixed inset-0 bg-void">
      <h1 className="sr-only">{props.labels.title}</h1>
      {webgl === false ? (
        <MuseumFallback exhibits={props.exhibits} intro={props.labels.noWebgl} sources={props.labels.sources} />
      ) : (
        <>
          <p className="absolute inset-0 flex items-center justify-center font-mono text-label uppercase text-fg-2">
            {props.labels.loading}
          </p>
          {webgl && <Museum {...props} />}
        </>
      )}
    </main>
  );
}
