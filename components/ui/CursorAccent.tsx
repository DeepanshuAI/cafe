"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Optional desktop-only pointer accent displayed solely above elements tagged
 * with `data-cursor="..."`. Never replaces or disables the native system cursor.
 */
export function CursorAccent() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX + 18);
      y.set(event.clientY + 18);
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
  }, [prefersReduced, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      animate={{
        opacity: label ? 1 : 0,
        scale: label ? 1 : 0.85,
      }}
      transition={{ duration: 0.18 }}
      className="no-print pointer-events-none fixed left-0 top-0 z-[90] hidden border border-cream/35 bg-espresso/92 px-3 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-cream lg:block"
    >
      {label || ""}
    </motion.div>
  );
}
