export type EventName = "demo_click" | "waitlist_click" | "waitlist_signup";

declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Record<string, string> }) => void;
    umami?: { track: (event: string, data?: Record<string, string>) => void };
  }
}

/** No personal data in events. */
export function track(event: EventName, props?: Record<string, string>) {
  window.plausible?.(event, props ? { props } : undefined);
  window.umami?.track(event, props);
}
