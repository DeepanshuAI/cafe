"use client";

import { useEffect, useState } from "react";
import { getOpeningStatus, type LiveOpeningStatus } from "@/lib/business-config";

/**
 * Isolated client status indicator refreshing verified café hours in IST
 * without making the entire HeroSection a client component.
 */
export function LiveOpeningBadge() {
  const [status, setStatus] = useState<LiveOpeningStatus>(() =>
    getOpeningStatus()
  );

  useEffect(() => {
    setStatus(getOpeningStatus(new Date()));
    const interval = window.setInterval(() => {
      setStatus(getOpeningStatus(new Date()));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${
          status.isVerified
            ? status.isOpen
              ? "bg-sage"
              : "bg-caramel"
            : "bg-taupe"
        }`}
      />
      <span suppressHydrationWarning>
        {status.label}
        {status.detail ? ` · ${status.detail}` : ""}
      </span>
    </>
  );
}
