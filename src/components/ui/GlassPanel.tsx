import type { ReactNode } from "react";
import { eraBar } from "@/lib/era";
import type { EventKind } from "@/schemas/event";

type GlassPanelProps = {
  children: ReactNode;
  as?: "div" | "article" | "li" | "aside" | "section";
  /** Adds the era marker (solid amber / dashed cyan bar on the left edge). */
  kind?: EventKind;
  interactive?: boolean;
  className?: string;
  id?: string;
  labelledBy?: string;
};

export function GlassPanel({ children, as: Tag = "div", kind, interactive, className = "", id, labelledBy }: GlassPanelProps) {
  // Tailwind v4 emits `content` for before: utilities, so no content-[''] is needed.
  const marker = kind ? `before:absolute before:inset-y-5 before:left-0 ${eraBar[kind]}` : "";
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={`glass relative ${interactive ? "glass-interactive" : ""} ${marker} ${className}`}
    >
      {children}
    </Tag>
  );
}
