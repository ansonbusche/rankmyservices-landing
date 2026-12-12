"use client";

import { useSyncExternalStore } from "react";
import { adTrackingOptedOut, setAdTrackingOptOut } from "@/lib/funnel/client";

const listeners = new Set<() => void>();
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

/**
 * One switch for all measurement on the site: analytics on every page and the
 * Meta Pixel on the free-audit pages. Stored in this browser only.
 */
export function PrivacyChoices() {
  const out = useSyncExternalStore(subscribe, adTrackingOptedOut, () => null);
  if (out === null) return null;
  return (
    <div className="rounded-2xl border border-border bg-paper-alt p-5">
      <p className="text-[0.95rem] text-ink" role="status">
        Measurement in this browser is currently <strong>{out ? "off" : "on"}</strong>.
      </p>
      <button
        type="button"
        onClick={() => {
          setAdTrackingOptOut(!out);
          listeners.forEach((l) => l());
        }}
        className="mt-3 rounded-full bg-ink px-5 py-2.5 text-[0.9rem] font-semibold text-paper hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
      >
        {out ? "Turn measurement back on" : "Turn measurement off"}
      </button>
      <p className="mt-3 text-[0.85rem] text-ink-soft">
        The change applies from your next page view. If your browser sends the Global Privacy Control signal,
        measurement stays off whatever this switch says.
      </p>
    </div>
  );
}
