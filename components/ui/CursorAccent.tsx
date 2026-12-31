"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lightweight desktop-only pointer accent displayed solely above elements tagged
 * with `data-cursor="..."`. Uses direct GPU transform without heavy animation bundles.
 */
export function CursorAccent() {
  const [label, setLabel] = useState<string | null>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) {
      return;
    }

    const onMove = (event: PointerEvent) => {
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${event.clientX + 18}px, ${event.clientY + 18}px, 0)`;
      }
      const target = event.target as HTMLElement | null;
      const tagged = target?.closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(tagged?.dataset.cursor || null);
    };

    const onLeave = () => setLabel(null);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`no-print pointer-events-none fixed left-0 top-0 z-[90] hidden border border-cream/35 bg-espresso/92 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-cream transition-opacity duration-150 lg:block ${
        label ? "opacity-100" : "opacity-0"
      }`}
    >
      {label || ""}
    </div>
  );
}
