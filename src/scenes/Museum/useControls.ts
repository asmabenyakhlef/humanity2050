"use client";

import { useEffect, useEffectEvent } from "react";
import { clearInput, isMoveKey, pressKey, releaseKey } from "./input";

type Handlers = { onEnter: () => void; onClose: () => void; onSkip: () => void; onRecord: () => void; locked: boolean };

const typing = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
const activatable = (target: EventTarget | null) => target instanceof HTMLElement && ["A", "BUTTON"].includes(target.tagName);

export function useControls({ onEnter, onClose, onSkip, onRecord, locked }: Handlers) {
  const onDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || typing(event.target)) return;
    if (event.key === "Escape") onClose();
    else if (locked) return;
    else if (isMoveKey(event.code)) pressKey(event.code);
    else if (event.key === "f" || event.key === "F") onRecord();
    else if (event.code === "Space" && !activatable(event.target)) onSkip();
    else if (event.key === "e" || event.key === "E" || (event.key === "Enter" && !activatable(event.target))) onEnter();
    else return;
    event.preventDefault();
  });

  useEffect(() => {
    const onUp = (event: KeyboardEvent) => releaseKey(event.code);
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", clearInput);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", clearInput);
      clearInput();
    };
  }, []);
}
