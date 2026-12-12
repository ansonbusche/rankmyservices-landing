"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { BRAND_NAME, BRAND_WORDMARK, PHONE_DISPLAY, TEL_HREF } from "@/lib/config";
import { adTrackingOptedOut, setAdTrackingOptOut } from "@/lib/funnel/client";

export function FunnelHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="container-page flex h-16 items-center justify-between">
        <span className="flex items-center gap-2.5 text-cream-on-dark">
          <span className="flex size-7 items-center justify-center rounded-full bg-signal text-[0.7rem] font-black text-ink">R</span>
          <span className="font-display text-[1.02rem] font-extrabold tracking-tight">{BRAND_WORDMARK}</span>
        </span>
        <a href={TEL_HREF} className="text-[0.85rem] font-semibold text-cream-on-dark-soft hover:text-cream-on-dark">
          {PHONE_DISPLAY}
        </a>
      </div>
    </header>
  );
}

const listeners = new Set<() => void>();
function subscribeOptOut(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

function AdTrackingToggle() {
  const out = useSyncExternalStore(subscribeOptOut, adTrackingOptedOut, () => null);
  if (out === null) return null;
  return (
    <button
      type="button"
      onClick={() => {
        setAdTrackingOptOut(!out);
        listeners.forEach((l) => l());
      }}
      className="py-2 underline underline-offset-2 hover:text-cream-on-dark"
    >
      {out ? "Ad measurement off — turn back on" : "Opt out of ad measurement"}
    </button>
  );
}

export function FunnelFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-night-soft bg-night py-10">
      <div className="container-page text-[0.8rem] leading-relaxed text-cream-on-dark-soft">
        <div className="flex flex-wrap items-center gap-x-6">
          <Link href="/privacy" className="py-2 hover:text-cream-on-dark">Privacy Policy</Link>
          <Link href="/free-visibility-audit/privacy-notice" className="py-2 hover:text-cream-on-dark">Audit privacy notice</Link>
          <Link href="/terms" className="py-2 hover:text-cream-on-dark">Terms</Link>
          <AdTrackingToggle />
        </div>
        <p className="mt-4 max-w-3xl">
          This page uses the Meta Pixel to measure whether our ads lead to audit requests. It does not share the
          answers you type into the form. Search rankings, AI recommendations, traffic and revenue can&rsquo;t be
          guaranteed. {BRAND_NAME} is not affiliated with or endorsed by Google, OpenAI or Meta.
        </p>
        <p className="mt-3">&copy; {year} {BRAND_NAME}</p>
      </div>
    </footer>
  );
}
