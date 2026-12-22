interface OrchidMarkProps {
  className?: string;
  strokeAccent?: string;
  strokePrimary?: string;
  animated?: boolean;
}

/**
 * Minimal architectural brand mark merging a rising steam wisp and orchid blossom.
 */
export function OrchidMark({
  className = "h-7 w-7",
  strokePrimary = "currentColor",
  strokeAccent = "#BA7753",
}: OrchidMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 10C37.2 18.8 40 26.2 32 34C24 26.2 26.8 18.8 32 10Z"
        stroke={strokePrimary}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 34C24.2 29.4 18 30.8 13.5 36.4C19.6 39 25.8 38.4 32 34Z"
        stroke={strokeAccent}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 34C39.8 29.4 46 30.8 50.5 36.4C44.4 39 38.2 38.4 32 34Z"
        stroke={strokeAccent}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 34V51"
        stroke={strokePrimary}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="32" cy="34" r="1.8" fill={strokeAccent} />
      <path
        d="M24 51H40"
        stroke={strokePrimary}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
