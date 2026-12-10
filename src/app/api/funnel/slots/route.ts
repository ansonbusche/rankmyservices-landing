import { NextResponse } from "next/server";
import { BOOKING, calendarConfigured, listSlots } from "@/lib/funnel/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Real open times from the owner's Google Calendar. Never invents slots. */
export async function GET() {
  if (!calendarConfigured()) {
    return NextResponse.json({ configured: false, slots: [] });
  }
  try {
    const slots = await listSlots();
    return NextResponse.json(
      { configured: true, timeZone: BOOKING.timeZone, minutes: BOOKING.minutes, slots },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (e) {
    console.error("[funnel/slots]", e);
    return NextResponse.json({ configured: true, error: "calendar_unavailable", slots: [] }, { status: 503 });
  }
}
