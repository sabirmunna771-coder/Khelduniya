export type AnalyticsEvent =
  | "page_view"
  | "game_card_impression"
  | "game_card_click"
  | "play_start"
  | "gameplay_start"
  | "gameplay_stop"
  | "fullscreen"
  | "favorite"
  | "rating"
  | "search"
  | "share"
  | "report"
  | "preview_video_play";

/**
 * First-party analytics helper.
 * Milestone 1 posts to the Next.js stub route /api/events.
 * When the Laravel API is live, point NEXT_PUBLIC_ANALYTICS_URL at
 * https://api.khelduniya.gg/api/v1/events and this file needs no other change.
 */
export function track(event: AnalyticsEvent, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const url = process.env.NEXT_PUBLIC_ANALYTICS_URL ?? "/api/events";
  const body = JSON.stringify({
    event,
    payload,
    path: window.location.pathname,
    sessionId: getSessionId(),
    ts: new Date().toISOString()
  });
  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, new Blob([body], { type: "application/json" }));
    } else {
      void fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
    }
  } catch {
    // Analytics must never break gameplay.
  }
}

function getSessionId(): string {
  const key = "kd_session_id";
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem(key, id);
  }
  return id;
}
