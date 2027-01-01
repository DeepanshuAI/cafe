"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  fromY?: number;
  toY?: number;
  yPercent?: number;
  start?: string;
}

/**
 * Desktop-only GPU-composited scroll parallax wrapper that keeps parent
 * editorial sections as Server Components with zero mobile/reduced-motion JS cost.
 */
export function ParallaxFrame({
  children,
  className = "",
  fromY,
  toY,
  yPercent,
  start = "top bottom",
}: ParallaxFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) {
      return;
    }

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled || !frameRef.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const triggerEl = frameRef.current.closest("section") ?? frameRef.current;
        const ctx = gsap.context(() => {
          if (typeof yPercent === "number") {
            gsap.to(frameRef.current, {
              yPercent,
              ease: "none",
              scrollTrigger: {
                trigger: triggerEl,
                start,
                end: "bottom top",
                scrub: true,
              },
            });
          } else if (typeof fromY === "number" && typeof toY === "number") {
            gsap.fromTo(
              frameRef.current,
              { y: fromY },
              {
                y: toY,
                ease: "none",
                scrollTrigger: {
                  trigger: triggerEl,
                  start,
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        }, frameRef);
        cleanup = () => ctx.revert();
      }
    );

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [fromY, start, toY, yPercent]);

  return (
    <div ref={frameRef} className={className}>
      {children}
    </div>
  );
}
