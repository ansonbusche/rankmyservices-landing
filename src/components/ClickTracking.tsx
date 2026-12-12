"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * One listener for every phone, text and email link on the site, so each tap
 * is counted exactly once wherever the link sits. These are intent signals
 * (a tap), not conversions: a conversion is only recorded when a form is
 * actually accepted (lead_submitted, contact_form_submitted).
 */
export function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const event = href.startsWith("tel:")
        ? "phone_clicked"
        : href.startsWith("sms:")
          ? "text_clicked"
          : href.startsWith("mailto:")
            ? "email_clicked"
            : href.startsWith("https://calendar.app.google/")
              ? "calendar_opened"
              : null;
      if (!event) return;
      trackEvent(event, { location: a.closest("[id]")?.id || "page", page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
