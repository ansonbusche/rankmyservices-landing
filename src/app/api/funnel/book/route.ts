import { NextResponse } from "next/server";
import { calendarConfigured, createBooking, requestContext, saveSubmission, sendMetaEvent } from "@/lib/funnel/server";

export const runtime = "nodejs";

const clip = (v: unknown, n = 200) => (typeof v === "string" ? v.trim().slice(0, n) : "");

/**
 * Books a real calendar event, records it, and only then reports Schedule.
 * The browser fires its Pixel Schedule with the returned eventId (deduped).
 */
export async function POST(req: Request) {
  if (!calendarConfigured()) return NextResponse.json({ error: "calendar_not_configured" }, { status: 503 });

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const leadId = clip(b.leadId, 64);
  const startIso = clip(b.startIso, 40);
  const email = clip(b.email, 160).toLowerCase();
  const name = clip(b.name, 120);
  if (!leadId || !startIso || Number.isNaN(Date.parse(startIso)) || !email || !name) {
    return NextResponse.json({ error: "validation" }, { status: 422 });
  }

  let result;
  try {
    result = await createBooking({
      startIso,
      attendeeEmail: email,
      attendeeName: name,
      internal: {
        rms_lead_id: leadId,
        rms_business: clip(b.businessName, 120),
        rms_industry: clip(b.industry, 60),
        rms_role: clip(b.role, 60),
        rms_utm_campaign: clip(b.utmCampaign, 150),
        rms_utm_content: clip(b.utmContent, 150),
      },
    });
  } catch (e) {
    console.error("[funnel/book]", e);
    return NextResponse.json({ error: "calendar_unavailable" }, { status: 503 });
  }
  if (!result.ok) return NextResponse.json({ error: result.reason }, { status: 409 });

  const ctx = requestContext(req);
  // Record the booking against the lead (the lead itself was saved earlier).
  await saveSubmission(ctx.origin, "visibility-audit-booking", {
    lead_id: leadId,
    booked_at: new Date().toISOString(),
    appointment_start: startIso,
    calendar_event_id: result.eventId,
    name,
    email,
    business_name: clip(b.businessName, 120),
    utm_campaign: clip(b.utmCampaign, 150),
    utm_content: clip(b.utmContent, 150),
    utm_term: clip(b.utmTerm, 150),
  }).catch(() => ({ ok: false }));

  const eventId = `schedule_${result.eventId}`;
  let capi: { sent: boolean; error?: string } = { sent: false, error: "opted_out" };
  if (!b.adOptOut) {
    capi = await sendMetaEvent({
      eventName: "Schedule",
      eventId,
      sourceUrl: req.headers.get("referer") ?? `${ctx.origin}/free-visibility-audit`,
      user: {
        email,
        externalId: leadId,
        fbp: clip(b.fbp, 200),
        fbc: clip(b.fbc, 300),
        ip: ctx.ip,
        userAgent: ctx.userAgent,
      },
    });
  }

  return NextResponse.json({ ok: true, eventId, startIso, meetLink: result.meetLink, capi: capi.sent ? "sent" : capi.error });
}
