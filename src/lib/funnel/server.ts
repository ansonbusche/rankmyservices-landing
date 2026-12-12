// Server-only helpers for the /free-visibility-audit funnel:
//   1. saveSubmission()  — stores a lead or booking in Netlify Forms
//   2. sendMetaEvent()   — Meta Conversions API (server side of Pixel dedup)
//   3. Google Calendar   — real free/busy slots and event creation
//
// Every credential is read from server environment variables only. Nothing
// here is imported by a client component, so no token reaches the browser.
import { createHash, randomUUID } from "node:crypto";
import { META_PIXEL_ID } from "@/lib/config";
import { appendFile } from "node:fs/promises";
import path from "node:path";

// ---------------------------------------------------------------------------
// Lead storage (Netlify Forms)
// ---------------------------------------------------------------------------

/**
 * Saves a submission to Netlify Forms by posting to the site's own static form
 * file (the same mechanism the site's existing contact forms use). The form
 * names must exist in public/__forms.html so Netlify registers them at deploy.
 *
 * In local development there is no Netlify Forms backend, so submissions are
 * appended to .funnel-dev-leads.jsonl (gitignored) instead.
 */
export async function saveSubmission(
  origin: string,
  formName: "visibility-audit" | "visibility-audit-booking",
  fields: Record<string, string>,
): Promise<{ ok: boolean; store: string }> {
  if (process.env.NODE_ENV !== "production" && !process.env.FUNNEL_FORMS_ORIGIN) {
    const file = path.join(process.cwd(), ".funnel-dev-leads.jsonl");
    await appendFile(file, JSON.stringify({ form: formName, at: new Date().toISOString(), ...fields }) + "\n");
    return { ok: true, store: "dev-file" };
  }

  const target = `${process.env.FUNNEL_FORMS_ORIGIN ?? origin}/__forms.html`;
  const body = new URLSearchParams({ "form-name": formName, ...fields });
  const res = await fetch(target, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
    redirect: "manual",
  });
  // Netlify answers a successful form POST with 200 (or a 3xx to a thank-you page).
  return { ok: res.status >= 200 && res.status < 400, store: "netlify-forms" };
}

// ---------------------------------------------------------------------------
// Meta Conversions API
// ---------------------------------------------------------------------------

const GRAPH_VERSION = process.env.META_GRAPH_VERSION ?? "v24.0";

const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");
const norm = (v?: string) => (v ?? "").trim().toLowerCase();

export type MetaUserContext = {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
  city?: string;
  state?: string;
  externalId?: string;
  fbp?: string;
  fbc?: string;
  ip?: string;
  userAgent?: string;
};

export function metaConfigured() {
  return Boolean(META_PIXEL_ID && process.env.META_CAPI_TOKEN);
}

/**
 * Sends one server event. Uses the SAME event_id the browser Pixel uses, so
 * Meta deduplicates the pair (matching event_name + event_id within 48h).
 * Only hashed identifiers are sent; no business name, website, industry or
 * free-text answers ever leave the server.
 */
export async function sendMetaEvent(opts: {
  eventName: "Lead" | "Schedule";
  eventId: string;
  sourceUrl: string;
  user: MetaUserContext;
}): Promise<{ sent: boolean; status?: number; error?: string }> {
  const pixelId = META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (!pixelId || !token) return { sent: false, error: "not_configured" };

  const u = opts.user;
  const digits = (u.phone ?? "").replace(/\D/g, "");
  const phone = digits.length === 10 ? `1${digits}` : digits;
  const user_data: Record<string, unknown> = {
    client_ip_address: u.ip,
    client_user_agent: u.userAgent,
    fbp: u.fbp || undefined,
    fbc: u.fbc || undefined,
  };
  if (u.email) user_data.em = [sha256(norm(u.email))];
  if (phone) user_data.ph = [sha256(phone)];
  if (u.firstName) user_data.fn = [sha256(norm(u.firstName))];
  if (u.lastName) user_data.ln = [sha256(norm(u.lastName))];
  if (u.city) user_data.ct = [sha256(norm(u.city).replace(/[^a-z]/g, ""))];
  if (u.state) user_data.st = [sha256(norm(u.state).replace(/[^a-z]/g, ""))];
  if (u.externalId) user_data.external_id = [sha256(u.externalId)];
  user_data.country = [sha256("us")];

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: opts.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: opts.eventId,
        action_source: "website",
        event_source_url: opts.sourceUrl,
        user_data,
        custom_data: { content_name: "free_visibility_audit" },
      },
    ],
  };
  if (process.env.META_TEST_EVENT_CODE) payload.test_event_code = process.env.META_TEST_EVENT_CODE;

  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) },
    );
    if (!res.ok) return { sent: false, status: res.status, error: (await res.text()).slice(0, 300) };
    return { sent: true, status: res.status };
  } catch (e) {
    return { sent: false, error: e instanceof Error ? e.message : "fetch_failed" };
  }
}

export function requestContext(req: Request) {
  const h = req.headers;
  const ip =
    h.get("x-nf-client-connection-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    undefined;
  return { ip, userAgent: h.get("user-agent") ?? undefined, origin: new URL(req.url).origin };
}

export const newId = () => randomUUID();

// ---------------------------------------------------------------------------
// Google Calendar booking
// ---------------------------------------------------------------------------

export const BOOKING = {
  title: "Free Google & AI Visibility Review",
  minutes: Number(process.env.BOOKING_DURATION_MIN ?? 30),
  bufferMin: Number(process.env.BOOKING_BUFFER_MIN ?? 10),
  minNoticeHours: Number(process.env.BOOKING_MIN_NOTICE_HOURS ?? 12),
  horizonDays: Number(process.env.BOOKING_HORIZON_DAYS ?? 14),
  timeZone: process.env.BOOKING_TIMEZONE ?? "America/Denver",
  // "1-5 09:00-17:00" = Monday–Friday, 9am–5pm local. Several ranges may be
  // separated by ";", e.g. "1-4 09:00-17:00;5 09:00-12:00".
  hours: process.env.BOOKING_HOURS ?? "1-5 09:00-17:00",
  calendarId: process.env.GOOGLE_CALENDAR_ID ?? "primary",
};

export function calendarConfigured() {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_REFRESH_TOKEN,
  );
}

async function googleAccessToken(): Promise<string> {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN!,
      grant_type: "refresh_token",
    }).toString(),
  });
  if (!res.ok) throw new Error(`google_token_${res.status}`);
  return ((await res.json()) as { access_token: string }).access_token;
}

/** Offset (ms) of a time zone from UTC at a given instant. */
function tzOffsetMs(at: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
      .formatToParts(at)
      .map((p) => [p.type, p.value]),
  );
  const asUtc = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute, +parts.second);
  return asUtc - at.getTime();
}

/** Converts a wall-clock time in `timeZone` to a UTC Date (DST-aware). */
function zonedToUtc(y: number, m: number, d: number, hh: number, mm: number, timeZone: string) {
  const guess = new Date(Date.UTC(y, m - 1, d, hh, mm));
  const first = new Date(guess.getTime() - tzOffsetMs(guess, timeZone));
  return new Date(guess.getTime() - tzOffsetMs(first, timeZone));
}

function parseHours(spec: string) {
  // returns map weekday(0=Sun..6) -> [startMin, endMin][]
  const map = new Map<number, [number, number][]>();
  for (const chunk of spec.split(";").map((s) => s.trim()).filter(Boolean)) {
    const [days, times] = chunk.split(/\s+/);
    const [d1, d2] = days.split("-").map(Number);
    const [t1, t2] = times.split("-").map((t) => {
      const [h, m] = t.split(":").map(Number);
      return h * 60 + m;
    });
    for (let d = d1; d <= (d2 ?? d1); d++) {
      const wd = d % 7;
      map.set(wd, [...(map.get(wd) ?? []), [t1, t2]]);
    }
  }
  return map;
}

type Busy = { start: number; end: number };

async function freeBusy(token: string, from: Date, to: Date): Promise<Busy[]> {
  const res = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      timeMin: from.toISOString(),
      timeMax: to.toISOString(),
      items: [{ id: BOOKING.calendarId }],
    }),
  });
  if (!res.ok) throw new Error(`google_freebusy_${res.status}`);
  const data = (await res.json()) as { calendars: Record<string, { busy: { start: string; end: string }[] }> };
  const cal = Object.values(data.calendars)[0];
  return (cal?.busy ?? []).map((b) => ({ start: Date.parse(b.start), end: Date.parse(b.end) }));
}

/** Real open slots from the owner's Google Calendar (never invented). */
export async function listSlots(now = new Date()): Promise<string[]> {
  const token = await googleAccessToken();
  const earliest = now.getTime() + BOOKING.minNoticeHours * 3600_000;
  const until = new Date(now.getTime() + BOOKING.horizonDays * 86400_000);
  const busy = await freeBusy(token, now, until);
  const hours = parseHours(BOOKING.hours);
  const step = 30; // start times on the half hour
  const len = BOOKING.minutes * 60_000;
  const buf = BOOKING.bufferMin * 60_000;
  const slots: string[] = [];

  for (let i = 0; i <= BOOKING.horizonDays; i++) {
    const day = new Date(now.getTime() + i * 86400_000);
    const local = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: BOOKING.timeZone, year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" })
        .formatToParts(day)
        .map((p) => [p.type, p.value]),
    );
    const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(local.weekday);
    for (const [s, e] of hours.get(wd) ?? []) {
      for (let t = s; t + BOOKING.minutes <= e; t += step) {
        const start = zonedToUtc(+local.year, +local.month, +local.day, Math.floor(t / 60), t % 60, BOOKING.timeZone).getTime();
        if (start < earliest || start > until.getTime()) continue;
        const clash = busy.some((b) => start - buf < b.end && start + len + buf > b.start);
        if (!clash) slots.push(new Date(start).toISOString());
      }
    }
  }
  return [...new Set(slots)].sort();
}

export async function createBooking(opts: {
  startIso: string;
  attendeeEmail: string;
  attendeeName: string;
  /** Stored as private extended properties: visible to the calendar owner, not to the guest. */
  internal: Record<string, string>;
}): Promise<{ ok: true; eventId: string; htmlLink?: string; meetLink?: string } | { ok: false; reason: string }> {
  const token = await googleAccessToken();
  const start = new Date(opts.startIso);
  const end = new Date(start.getTime() + BOOKING.minutes * 60_000);
  const buf = BOOKING.bufferMin * 60_000;

  // Re-check availability at booking time so two people can't take one slot.
  const busy = await freeBusy(token, new Date(start.getTime() - buf), new Date(end.getTime() + buf));
  if (busy.length > 0) return { ok: false, reason: "slot_taken" };
  if (start.getTime() < Date.now() + BOOKING.minNoticeHours * 3600_000) return { ok: false, reason: "too_soon" };

  const res = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(BOOKING.calendarId)}/events?sendUpdates=all&conferenceDataVersion=1`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        summary: `${BOOKING.title} — Rank My Services`,
        description:
          "Your free Google & AI visibility review with Rank My Services. We'll walk through what we found " +
          "about your business's search and AI visibility and answer your questions. No obligation.\n\n" +
          "Need to reschedule? Reply to this invite or call/text (385) 550-7726.",
        extendedProperties: {
          private: Object.fromEntries(
            Object.entries(opts.internal).map(([k, v]) => [k.slice(0, 44), String(v).slice(0, 1000)]),
          ),
        },
        start: { dateTime: start.toISOString(), timeZone: BOOKING.timeZone },
        end: { dateTime: end.toISOString(), timeZone: BOOKING.timeZone },
        attendees: [{ email: opts.attendeeEmail, displayName: opts.attendeeName }],
        guestsCanSeeOtherGuests: false,
        guestsCanInviteOthers: false,
        conferenceData: { createRequest: { requestId: randomUUID(), conferenceSolutionKey: { type: "hangoutsMeet" } } },
        reminders: { useDefault: false, overrides: [{ method: "email", minutes: 24 * 60 }, { method: "popup", minutes: 15 }] },
      }),
    },
  );
  if (!res.ok) return { ok: false, reason: `google_insert_${res.status}` };
  const ev = (await res.json()) as { id: string; htmlLink?: string; hangoutLink?: string };
  return { ok: true, eventId: ev.id, htmlLink: ev.htmlLink, meetLink: ev.hangoutLink };
}
