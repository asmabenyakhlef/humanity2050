"use client";

/**
 * DOM label layer for the 3D stage. The overlay (DOM, outside the Canvas) registers its label
 * elements here by id; anchors inside the Canvas project their world position and move them.
 * Replaces drei <Html>, which created one React root per label and leaked them into <body>.
 */
const elements = new Map<string, HTMLElement>();
const refs = new Map<string, (el: HTMLElement | null) => void>();

/** Stable ref callback for the label with this id. */
export function labelRef(id: string) {
  let ref = refs.get(id);
  if (!ref) {
    ref = (el) => {
      if (el) elements.set(id, el);
      else elements.delete(id);
    };
    refs.set(id, ref);
  }
  return ref;
}

export function getLabel(id: string): HTMLElement | undefined {
  return elements.get(id);
}
