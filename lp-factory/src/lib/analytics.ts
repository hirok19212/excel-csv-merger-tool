type EventName = "cta_click" | "form_submit" | "scroll_depth";

export function trackEvent(event: EventName, params: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  if ((window as any).gtag) {
    (window as any).gtag("event", event, params);
  }
}
