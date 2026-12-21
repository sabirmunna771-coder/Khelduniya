import { NextResponse } from "next/server";

/**
 * Temporary analytics stub for Milestone 1.
 * Accepts first-party events and acknowledges them. When the Laravel API is
 * live, the web client posts to /api/v1/events there instead
 * (NEXT_PUBLIC_ANALYTICS_URL) and events land in the play_events table.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { event?: string };
    if (!body || typeof body.event !== "string") {
      return NextResponse.json({ ok: false, error: "event is required" }, { status: 400 });
    }
    // Intentionally not persisted in Milestone 1.
    return NextResponse.json({ ok: true, received: body.event });
  } catch {
    return NextResponse.json({ ok: false, error: "invalid JSON" }, { status: 400 });
  }
}
