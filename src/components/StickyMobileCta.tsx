"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { CtaLink } from "@/components/ui/CtaLink";
import { PHONE_E164, PRIMARY_CTA_SHORT } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Scroll depth (px) after which the mobile bar slides in. The chat button uses the same value. */
export const STICKY_REVEAL_Y = 640;

export function StickyMobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > STICKY_REVEAL_Y);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        // Kept above other fixed elements so the primary mobile CTA is always tappable.
        "fixed inset-x-0 bottom-0 z-[100000000] flex gap-2.5 border-t border-border bg-paper/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 md:hidden",
        visible ? "translate-y-0" : "translate-y-full"
      )}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={`tel:${PHONE_E164}`}
        onClick={() => trackEvent("phone_clicked", { location: "sticky_mobile" })}
        aria-label="Call or text Rank My Services"
        className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-border-strong bg-white px-5 text-[0.95rem] font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
      >
        <Phone className="size-4" aria-hidden="true" />
        Call / Text
      </a>
      <CtaLink event="hero_cta_clicked" variant="primary" className="flex-1">
        {PRIMARY_CTA_SHORT}
      </CtaLink>
    </div>
  );
}
