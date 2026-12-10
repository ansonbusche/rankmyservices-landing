import { NextResponse } from "next/server";
import { INDUSTRIES, ROLES, GOALS, ATTRIBUTION_KEYS, qualificationStatus, type LeadInput } from "@/lib/funnel/shared";
import { newId, requestContext, saveSubmission, sendMetaEvent } from "@/lib/funnel/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: unknown, n = 200) => (typeof v === "string" ? v.trim().slice(0, n) : "");

/**
 * Saves a qualification-form lead FIRST, then (only if the save succeeded)
 * sends the server-side Lead event. The browser fires its Pixel Lead with the
 * returned eventId, so Meta deduplicates the pair.
 */
export async function POST(req: Request) {
  let b: Partial<LeadInput>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: pretend success, store nothing, fire nothing.
  if (clip(b.botField)) return NextResponse.json({ ok: true, leadId: newId(), eventId: newId() });

  const lead = {
    firstName: clip(b.firstName, 60),
    lastName: clip(b.lastName, 60),
    businessName: clip(b.businessName, 120),
    website: b.noWebsite ? "" : clip(b.website, 200),
    industry: clip(b.industry, 60),
    city: clip(b.city, 80),
    state: clip(b.state, 40),
    email: clip(b.email, 160).toLowerCase(),
    phone: clip(b.phone, 30),
    role: clip(b.role, 60),
    goal: clip(b.goal, 80),
  };

  const errors: string[] = [];
  if (!lead.firstName) errors.push("firstName");
  if (!lead.lastName) errors.push("lastName");
  if (!lead.businessName) errors.push("businessName");
  if (!b.noWebsite && !lead.website) errors.push("website");
  if (!(INDUSTRIES as readonly string[]).includes(lead.industry)) errors.push("industry");
  if (!lead.city) errors.push("city");
  if (!lead.state) errors.push("state");
  if (!EMAIL_RE.test(lead.email)) errors.push("email");
  if (lead.phone.replace(/\D/g, "").length < 10) errors.push("phone");
  if (!(ROLES as readonly string[]).includes(lead.role)) errors.push("role");
  if (lead.goal && !(GOALS as readonly string[]).includes(lead.goal)) errors.push("goal");
  if (b.consent !== true) errors.push("consent");
  if (errors.length) return NextResponse.json({ error: "validation", fields: errors }, { status: 422 });

  const attribution: Record<string, string> = {};
  for (const k of ATTRIBUTION_KEYS) {
    const v = clip(b.attribution?.[k], 150);
    if (v) attribution[k] = v;
  }

  const ctx = requestContext(req);
  const leadId = newId();
  const eventId = `lead_${leadId}`;
  const submittedAt = new Date().toISOString();

  const saved = await saveSubmission(ctx.origin, "visibility-audit", {
    lead_id: leadId,
    submitted_at: submittedAt,
    first_name: lead.firstName,
    last_name: lead.lastName,
    business_name: lead.businessName,
    website: lead.website || "No website",
    industry: lead.industry,
    city: lead.city,
    state: lead.state,
    email: lead.email,
    phone: lead.phone,
    role: lead.role,
    goal: lead.goal,
    qualification_status: qualificationStatus(lead.role),
    contact_consent: "yes",
    ...attribution,
  }).catch(() => ({ ok: false, store: "error" }));

  if (!saved.ok) {
    // Nothing was stored, so no conversion is reported.
    return NextResponse.json({ error: "save_failed" }, { status: 502 });
  }

  let capi: { sent: boolean; error?: string } = { sent: false, error: "opted_out" };
  if (!b.adOptOut) {
    capi = await sendMetaEvent({
      eventName: "Lead",
      eventId,
      sourceUrl: req.headers.get("referer") ?? `${ctx.origin}/free-visibility-audit`,
      user: {
        email: lead.email,
        phone: lead.phone,
        firstName: lead.firstName,
        lastName: lead.lastName,
        city: lead.city,
        state: lead.state,
        externalId: leadId,
        fbp: clip(b.fbp, 200),
        fbc: clip(b.fbc, 300),
        ip: ctx.ip,
        userAgent: ctx.userAgent,
      },
    });
  }

  return NextResponse.json({ ok: true, leadId, eventId, store: saved.store, capi: capi.sent ? "sent" : capi.error });
}
