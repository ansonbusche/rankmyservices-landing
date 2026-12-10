"use client";

import { useMemo, useSyncExternalStore } from "react";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { BOOKING_URL, PHONE_DISPLAY, SMS_HREF, TEL_HREF } from "@/lib/config";

type Booking = { firstName: string; startIso: string; meetLink: string };

const noop = () => () => {};

export function ConfirmedDetails() {
  const rawBooking = useSyncExternalStore(noop, () => sessionStorage.getItem("rms_funnel_booking"), () => null);
  const rawLead = useSyncExternalStore(noop, () => sessionStorage.getItem("rms_funnel_lead"), () => null);
  const booking = useMemo<Booking | null>(() => {
    try {
      return rawBooking ? (JSON.parse(rawBooking) as Booking) : null;
    } catch {
      return null;
    }
  }, [rawBooking]);
  const name = useMemo(() => {
    try {
      return rawLead ? ((JSON.parse(rawLead).firstName as string) ?? "") : "";
    } catch {
      return "";
    }
  }, [rawLead]);

  const when = booking
    ? new Intl.DateTimeFormat("en-US", { timeZone: "America/Denver", weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" }).format(new Date(booking.startIso))
    : "";

  return (
    <div className="rounded-3xl border border-border-strong bg-white p-7 sm:p-10">
      <span className="flex size-12 items-center justify-center rounded-full bg-good/10 text-good">
        {booking ? <CalendarCheck className="size-6" /> : <CheckCircle2 className="size-6" />}
      </span>
      <h1 className="mt-5 font-display text-[1.9rem] font-bold leading-tight tracking-tight text-ink">
        {booking ? `You're booked${booking.firstName ? `, ${booking.firstName}` : ""}.` : `Thanks${name ? `, ${name}` : ""} — we've got your request.`}
      </h1>
      {booking ? (
        <p className="mt-3 text-[1.05rem] text-ink-soft">
          <strong className="text-ink">Free Google &amp; AI Visibility Review</strong> · 25 minutes · {when}
        </p>
      ) : (
        <>
          <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-soft">
            If you haven&rsquo;t picked a time yet, book your 25-minute review below. Otherwise we&rsquo;ll reach out within one business day, or you can{" "}
            <a href={TEL_HREF} className="font-semibold text-ink underline">call</a> or{" "}
            <a href={SMS_HREF} className="font-semibold text-ink underline">text {PHONE_DISPLAY}</a>.
          </p>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 text-[1rem] font-semibold text-white transition-colors hover:bg-signal-dim"
          >
            <CalendarCheck className="size-4" /> Pick a Time
          </a>
        </>
      )}

      <h2 className="mt-8 font-display text-[1.15rem] font-bold text-ink">What happens next</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-[0.98rem] leading-relaxed text-ink-soft">
        {booking && <li>A calendar invitation with the video-call link is on its way to your email. Accept it so it&rsquo;s on your calendar.</li>}
        <li>Before the call, we review your website, Google and local presence, AI search visibility and nearby competitors.</li>
        <li>On the call, we walk you through what we found and the improvements we&rsquo;d prioritize. No pressure, no obligation.</li>
      </ol>
      {booking?.meetLink && (
        <a href={booking.meetLink} className="mt-6 inline-flex rounded-full border border-border-strong px-5 py-3 text-[0.95rem] font-semibold text-ink hover:bg-paper-alt">
          Video call link
        </a>
      )}
      <p className="mt-8 text-[0.88rem] text-ink-faint">
        Need to reschedule? Reply to the calendar invite or call/text {PHONE_DISPLAY}.
      </p>
    </div>
  );
}
