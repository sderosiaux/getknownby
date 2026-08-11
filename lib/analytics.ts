// Single analytics adapter. GA4 today; PostHog can be added here later
// without touching call sites.

export type AnalyticsEvent =
  | "hero_waitlist_submit"
  | "final_waitlist_submit"
  | "waitlist_success"
  | "waitlist_error"
  | "demo_search_submit"
  | "demo_result_view"
  | "integration_section_view"
  | "influence_graph_section_view";

type Gtag = (
  command: "event",
  eventName: string,
  params?: Record<string, string | number | undefined>,
) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

export function track(
  event: AnalyticsEvent,
  params?: Record<string, string | number | undefined>,
): void {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}

export function getUtmParams(): Record<string, string | undefined> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const pick = (key: string) => params.get(key) ?? undefined;
  return {
    utm_source: pick("utm_source"),
    utm_medium: pick("utm_medium"),
    utm_campaign: pick("utm_campaign"),
    utm_content: pick("utm_content"),
    referrer: document.referrer || undefined,
  };
}
