/**
 * Privacy-respecting GA4 custom event helper.
 * Fires only when NEXT_PUBLIC_GA4_ID is configured and window.gtag is loaded.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}
