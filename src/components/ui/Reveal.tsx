import type { ReactNode } from "react";

type RevealProps = { children: ReactNode; delay?: number; className?: string };

/**
 * Page-load entrance, pure CSS so server-rendered content never depends on JS to become visible.
 * Reduced motion is handled globally in globals.css. Use `motion/react` for interactive transitions.
 */
export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <div
      className={`animate-reveal ${className}`}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
