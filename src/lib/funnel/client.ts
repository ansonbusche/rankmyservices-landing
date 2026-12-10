"use client";
// Browser-side helpers for the funnel: attribution capture, Meta cookies,
// ad-tracking opt-out, and Pixel calls that carry an eventID for dedup.
import { type Attribution } from "@/lib/funnel/shared";

const ATTR_KEY = "rms_funnel_attr";
const OPTOUT_KEY = "rms_ad_optout";

/** First touch in this browser session wins; later pages don't overwrite it. */
export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  const existing = sessionStorage.getItem(ATTR_KEY);
  if (existing) return JSON.parse(existing) as Attribution;

  const q = new URLSearchParams(window.location.search);
  const a: Attribution = {};
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const) {
    const v = q.get(k);
    if (v) a[k] = v.slice(0, 150);
  }
  if (q.get("fbclid")) a.fbclid_present = "yes";
  a.landing_path = window.location.pathname;
  if (document.referrer) {
    try {
      a.referrer_host = new URL(document.referrer).host;
    } catch {}
  }
  sessionStorage.setItem(ATTR_KEY, JSON.stringify(a));

  return a;
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  const s = sessionStorage.getItem(ATTR_KEY);
  return s ? (JSON.parse(s) as Attribution) : {};
}

function cookie(name: string) {
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${name}=`))
    ?.split("=")[1];
}

/** _fbp / _fbc as set by the Pixel. Falls back to building fbc from fbclid. */
export function metaCookies(): { fbp?: string; fbc?: string } {
  if (typeof window === "undefined") return {};
  const fbp = cookie("_fbp");
  let fbc = cookie("_fbc");
  const fbclid = new URLSearchParams(window.location.search).get("fbclid") ?? sessionStorage.getItem("rms_fbclid");
  if (!fbc && fbclid) fbc = `fb.1.${Date.now()}.${fbclid}`;
  return { fbp, fbc };
}

export function rememberFbclid() {
  const id = new URLSearchParams(window.location.search).get("fbclid");
  if (id) sessionStorage.setItem("rms_fbclid", id);
}

export function adTrackingOptedOut(): boolean {
  if (typeof window === "undefined") return true;
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  return gpc || localStorage.getItem(OPTOUT_KEY) === "1";
}

export function setAdTrackingOptOut(out: boolean) {
  if (out) localStorage.setItem(OPTOUT_KEY, "1");
  else localStorage.removeItem(OPTOUT_KEY);
  window.fbq?.("consent", out ? "revoke" : "grant");
}

/**
 * Fires a Pixel standard event with the server's eventID so the browser and
 * Conversions API copies deduplicate. Each eventID fires at most once per
 * browser (guards against re-renders, back/forward and refresh).
 */
export function pixelTrackOnce(event: "Lead" | "Schedule" | "ViewContent", eventId: string, data: Record<string, string> = {}) {
  if (typeof window === "undefined" || adTrackingOptedOut()) return;
  const key = `rms_fired_${eventId}`;
  if (localStorage.getItem(key)) return;
  localStorage.setItem(key, "1");
  window.fbq?.("track", event, { content_name: "free_visibility_audit", ...data }, { eventID: eventId });
}
