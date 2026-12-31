import type { ReactNode } from "react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Zero-JS Server wrapper preserving semantic editorial spacing and full
 * initial SSR visibility without mount-time layout reads or hydration blocking.
 */
export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}

interface CurtainImageRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Lightweight Server container for editorial photography frames with zero
 * mount-time forced reflows or hidden clip-paths.
 */
export function CurtainImageReveal({
  children,
  className = "",
}: CurtainImageRevealProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="h-full w-full">{children}</div>
    </div>
  );
}
