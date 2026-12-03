"use client";

import { useEffect, useEffectEvent } from "react";

type Handlers = { onPrevious: () => void; onNext: () => void; onEnter: () => void; onEscape: () => void };

const typing = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
const activatable = (target: EventTarget | null) => target instanceof HTMLElement && ["A", "BUTTON"].includes(target.tagName);

export function useMuseumKeys({ onPrevious, onNext, onEnter, onEscape }: Handlers) {
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || typing(event.target)) return;
    if (event.key === "ArrowLeft") onPrevious();
    else if (event.key === "ArrowRight") onNext();
    else if (event.key === "Escape") onEscape();
    else if (event.key === "e" || event.key === "E" || (event.key === "Enter" && !activatable(event.target))) onEnter();
    else return;
    event.preventDefault();
  });

  useEffect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
