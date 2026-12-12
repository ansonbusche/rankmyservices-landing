"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarCheck, CheckCircle2, ExternalLink, Loader2, Lock } from "lucide-react";
import { GOALS, INDUSTRIES, ROLES } from "@/lib/funnel/shared";
import { adTrackingOptedOut, getAttribution, metaCookies, pixelTrackOnce } from "@/lib/funnel/client";
import { BOOKING_EMBED_URL, BOOKING_URL, PHONE_DISPLAY, SMS_HREF, TEL_HREF } from "@/lib/config";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3 | 4;

type Form = {
  businessName: string;
  website: string;
  noWebsite: boolean;
  industry: string;
  city: string;
  state: string;
  firstName: string;
  lastName: string;
  role: string;
  email: string;
  phone: string;
  goal: string;
  consent: boolean;
  botField: string;
};

const EMPTY: Form = {
  businessName: "",
  website: "",
  noWebsite: false,
  industry: "",
  city: "",
  state: "UT",
  firstName: "",
  lastName: "",
  role: "",
  email: "",
  phone: "",
  goal: "",
  consent: false,
  botField: "",
};

// Step 1: who you are and the business. Step 2: everything else we need (the lead is saved here).
// Step 3: book the call. Step 4: confirmation; the audit is prepared for booked calls.
const STEP_FIELDS: Record<1 | 2, (keyof Form)[]> = {
  1: ["firstName", "lastName", "businessName", "website", "industry", "city", "state"],
  2: ["role", "email", "phone", "consent"],
};

function validate(f: Form, step: 1 | 2): Partial<Record<keyof Form, string>> {
  const e: Partial<Record<keyof Form, string>> = {};
  if (step === 1) {
    if (!f.firstName.trim()) e.firstName = "Enter your first name.";
    if (!f.lastName.trim()) e.lastName = "Enter your last name.";
    if (!f.businessName.trim()) e.businessName = "Enter your business name.";
    if (!f.noWebsite && !f.website.trim()) e.website = "Enter your website, or tick “I don’t have a website”.";
    if (!f.industry) e.industry = "Choose your industry.";
    if (!f.city.trim()) e.city = "Enter your city.";
    if (!f.state.trim()) e.state = "Enter your state.";
  }
  if (step === 2) {
    if (!f.role) e.role = "Choose your role.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Enter a valid email address.";
    if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a 10-digit phone number.";
    if (!f.consent) e.consent = "Please confirm we can contact you about your audit.";
  }
  return e;
}

const inputCls =
  "mt-1.5 w-full rounded-xl border bg-paper-alt px-4 py-3 text-[1rem] text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-signal focus:ring-2 focus:ring-signal/25";

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[0.88rem] font-semibold text-ink">
        {label} {optional && <span className="font-normal text-ink-faint">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-[0.84rem] font-medium text-bad">
          {error}
        </p>
      )}
    </div>
  );
}

type SlotState =
  | { status: "loading" }
  | { status: "ready"; slots: string[]; timeZone: string }
  | { status: "unconfigured" }
  | { status: "error" };

export function AuditFunnelForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [lead, setLead] = useState<{ leadId: string } | null>(null);
  const [slots, setSlots] = useState<SlotState>({ status: "loading" });
  const [day, setDay] = useState<string>("");
  const [picked, setPicked] = useState<string>("");
  const [booking, setBooking] = useState(false);
  const [bookError, setBookError] = useState("");
  const [calendarLoaded, setCalendarLoaded] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  useEffect(() => {
    if (step > 1) {
      headingRef.current?.focus({ preventScroll: true });
      headingRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [step]);

  useEffect(() => {
    if (step !== 3) return;
    fetch("/api/funnel/slots", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { configured: boolean; slots: string[]; timeZone?: string; error?: string }) => {
        if (!d.configured) setSlots({ status: "unconfigured" });
        else if (d.error) setSlots({ status: "error" });
        else setSlots({ status: "ready", slots: d.slots, timeZone: d.timeZone ?? "America/Denver" });
      })
      .catch(() => setSlots({ status: "error" }));
  }, [step]);

  const byDay = useMemo(() => {
    if (slots.status !== "ready") return [] as [string, string[]][];
    const fmt = new Intl.DateTimeFormat("en-US", { timeZone: slots.timeZone, weekday: "short", month: "short", day: "numeric" });
    const m = new Map<string, string[]>();
    for (const s of slots.slots) {
      const k = fmt.format(new Date(s));
      m.set(k, [...(m.get(k) ?? []), s]);
    }
    return [...m.entries()];
  }, [slots]);

  const activeDay = day || byDay[0]?.[0] || "";

  const timeFmt = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: slots.status === "ready" ? slots.timeZone : "America/Denver",
        hour: "numeric",
        minute: "2-digit",
      }),
    [slots],
  );

  function next(e: FormEvent) {
    e.preventDefault();
    const s = step as 1 | 2;
    const v = validate(f, s);
    setErrors(v);
    if (Object.keys(v).length) {
      document.getElementById(`f-${STEP_FIELDS[s].find((k) => v[k])}`)?.focus();
      return;
    }
    if (s < 2) setStep(2);
    else void submitLead();
  }

  async function submitLead() {
    setSubmitting(true);
    setSubmitError("");
    const optOut = adTrackingOptedOut();
    try {
      const res = await fetch("/api/funnel/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, attribution: getAttribution(), ...metaCookies(), adOptOut: optOut }),
      });
      const d = await res.json();
      if (!res.ok || !d.ok) throw new Error(d.error ?? "failed");
      // Saved on the server — only now report the Lead (same eventID as CAPI).
      pixelTrackOnce("Lead", d.eventId);
      setLead({ leadId: d.leadId });
      sessionStorage.setItem("rms_funnel_lead", JSON.stringify({ firstName: f.firstName.trim() }));
      setStep(3);
    } catch {
      setSubmitError(`Something went wrong saving your request. Please try again, or call or text ${PHONE_DISPLAY}.`);
    } finally {
      setSubmitting(false);
    }
  }

  async function book() {
    if (!lead || !picked) return;
    setBooking(true);
    setBookError("");
    const a = getAttribution();
    try {
      const res = await fetch("/api/funnel/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId: lead.leadId,
          startIso: picked,
          email: f.email.trim(),
          name: `${f.firstName.trim()} ${f.lastName.trim()}`,
          businessName: f.businessName.trim(),
          industry: f.industry,
          role: f.role,
          utmCampaign: a.utm_campaign,
          utmContent: a.utm_content,
          utmTerm: a.utm_term,
          ...metaCookies(),
          adOptOut: adTrackingOptedOut(),
        }),
      });
      const d = await res.json();
      if (!res.ok || !d.ok) {
        if (d.error === "slot_taken" || d.error === "too_soon") {
          setBookError("That time was just taken. Please pick another.");
          setPicked("");
          setSlots({ status: "loading" });
          setDay("");
          const r = await fetch("/api/funnel/slots", { cache: "no-store" }).then((x) => x.json());
          setSlots({ status: "ready", slots: r.slots ?? [], timeZone: r.timeZone ?? "America/Denver" });
          return;
        }
        throw new Error(d.error);
      }
      pixelTrackOnce("Schedule", d.eventId);
      sessionStorage.setItem(
        "rms_funnel_booking",
        JSON.stringify({ firstName: f.firstName.trim(), startIso: d.startIso, meetLink: d.meetLink ?? "" }),
      );
      router.push("/free-visibility-audit/confirmed");
    } catch {
      setBookError(`We couldn’t book that time. Please try again, or call or text ${PHONE_DISPLAY}.`);
    } finally {
      setBooking(false);
    }
  }

  const err = (k: keyof Form) => errors[k];
  const aria = (k: keyof Form) => ({
    id: `f-${k}`,
    "aria-invalid": err(k) ? true : undefined,
    "aria-describedby": err(k) ? `f-${k}-err` : undefined,
  });

  const titles: Record<Step, string> = {
    1: "Tell us about you and your business",
    2: "A few more details",
    3: "Book your free 30-minute call",
    4: "You’re all set",
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
          Step {step} of 4
        </p>
        <div className="flex gap-1.5" aria-hidden>
          {[1, 2, 3, 4].map((i) => (
            <span key={i} className={cn("h-1.5 w-7 rounded-full", i <= step ? "bg-signal" : "bg-border-strong")} />
          ))}
        </div>
      </div>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-4 font-display text-[1.45rem] font-bold leading-tight tracking-tight text-ink outline-none"
      >
        {titles[step]}
      </h2>

      {step < 3 ? (
        <form onSubmit={next} noValidate className="mt-6 space-y-4">
          {/* Honeypot */}
          <div className="hidden" aria-hidden>
            <label>
              Leave this empty
              <input tabIndex={-1} autoComplete="off" value={f.botField} onChange={(e) => set("botField", e.target.value)} />
            </label>
          </div>

          {step === 1 && (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field id="f-firstName" label="First name" error={err("firstName")}>
                  <input {...aria("firstName")} className={cn(inputCls, err("firstName") ? "border-bad" : "border-border")} autoComplete="given-name" value={f.firstName} onChange={(e) => set("firstName", e.target.value)} />
                </Field>
                <Field id="f-lastName" label="Last name" error={err("lastName")}>
                  <input {...aria("lastName")} className={cn(inputCls, err("lastName") ? "border-bad" : "border-border")} autoComplete="family-name" value={f.lastName} onChange={(e) => set("lastName", e.target.value)} />
                </Field>
              </div>
              <Field id="f-businessName" label="Business name" error={err("businessName")}>
                <input {...aria("businessName")} className={cn(inputCls, err("businessName") ? "border-bad" : "border-border")} autoComplete="organization" value={f.businessName} onChange={(e) => set("businessName", e.target.value)} />
              </Field>
              <Field id="f-website" label="Business website" error={err("website")}>
                <input
                  {...aria("website")}
                  className={cn(inputCls, err("website") ? "border-bad" : "border-border", f.noWebsite && "opacity-50")}
                  inputMode="url"
                  autoComplete="url"
                  placeholder="yourbusiness.com"
                  disabled={f.noWebsite}
                  value={f.website}
                  onChange={(e) => set("website", e.target.value)}
                />
                <label className="mt-2 flex items-center gap-2 text-[0.88rem] text-ink-soft">
                  <input type="checkbox" className="size-4 accent-signal" checked={f.noWebsite} onChange={(e) => { set("noWebsite", e.target.checked); if (e.target.checked) set("website", ""); }} />
                  I don&rsquo;t have a website yet
                </label>
              </Field>
              <Field id="f-industry" label="Industry" error={err("industry")}>
                <select {...aria("industry")} className={cn(inputCls, err("industry") ? "border-bad" : "border-border")} value={f.industry} onChange={(e) => set("industry", e.target.value)}>
                  <option value="">Choose one…</option>
                  {INDUSTRIES.map((i) => <option key={i}>{i}</option>)}
                </select>
              </Field>
              <div className="grid grid-cols-[1fr_6.5rem] gap-3">
                <Field id="f-city" label="City" error={err("city")}>
                  <input {...aria("city")} className={cn(inputCls, err("city") ? "border-bad" : "border-border")} autoComplete="address-level2" value={f.city} onChange={(e) => set("city", e.target.value)} />
                </Field>
                <Field id="f-state" label="State" error={err("state")}>
                  <input {...aria("state")} className={cn(inputCls, err("state") ? "border-bad" : "border-border")} autoComplete="address-level1" value={f.state} onChange={(e) => set("state", e.target.value)} />
                </Field>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <fieldset>
                <legend className="text-[0.88rem] font-semibold text-ink">Your role in the business</legend>
                <div id="f-role" tabIndex={-1} className="mt-2 grid gap-2 outline-none" role="radiogroup" aria-describedby={err("role") ? "f-role-err" : undefined}>
                  {ROLES.map((r) => (
                    <label key={r} className={cn("flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[0.95rem] transition-colors", f.role === r ? "border-signal bg-signal-soft text-ink" : "border-border bg-paper-alt text-ink-soft hover:border-border-strong")}>
                      <input type="radio" name="role" value={r} className="size-4 accent-signal" checked={f.role === r} onChange={() => set("role", r)} />
                      {r}
                    </label>
                  ))}
                </div>
                {err("role") && <p id="f-role-err" className="mt-1.5 text-[0.84rem] font-medium text-bad">{err("role")}</p>}
              </fieldset>
              <Field id="f-email" label="Email" error={err("email")}>
                <input {...aria("email")} type="email" className={cn(inputCls, err("email") ? "border-bad" : "border-border")} autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} />
              </Field>
              <Field id="f-phone" label="Phone" error={err("phone")}>
                <input {...aria("phone")} type="tel" className={cn(inputCls, err("phone") ? "border-bad" : "border-border")} autoComplete="tel" inputMode="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} />
              </Field>
              <Field id="f-goal" label="What would you most like to improve?" optional>
                <select id="f-goal" className={cn(inputCls, "border-border")} value={f.goal} onChange={(e) => set("goal", e.target.value)}>
                  <option value="">Choose one…</option>
                  {GOALS.map((g) => <option key={g}>{g}</option>)}
                </select>
              </Field>
              <div>
                <label className="flex items-start gap-3 text-[0.85rem] leading-relaxed text-ink-soft">
                  <input id="f-consent" type="checkbox" className="mt-1 size-4 shrink-0 accent-signal" checked={f.consent} aria-invalid={err("consent") ? true : undefined} aria-describedby={err("consent") ? "f-consent-err" : undefined} onChange={(e) => set("consent", e.target.checked)} />
                  <span>
                    I agree that Rank My Services may contact me by phone, text or email about this audit request and consultation. Message and data rates may apply; reply STOP to opt out of texts. This does not sign me up for marketing emails. See our{" "}
                    <Link href="/free-visibility-audit/privacy-notice" className="font-semibold text-ink underline underline-offset-2" target="_blank">privacy notice</Link>.
                  </span>
                </label>
                {err("consent") && <p id="f-consent-err" className="mt-1.5 text-[0.84rem] font-medium text-bad">{err("consent")}</p>}
              </div>
            </>
          )}

          {submitError && <p role="alert" className="rounded-xl bg-bad/10 px-4 py-3 text-[0.88rem] text-bad">{submitError}</p>}

          <div className="flex items-center gap-3 pt-2">
            {step > 1 && (
              <button type="button" onClick={() => setStep((step - 1) as Step)} className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-5 py-3.5 text-[0.95rem] font-semibold text-ink transition-colors hover:bg-paper-alt">
                <ArrowLeft className="size-4" /> Back
              </button>
            )}
            <button type="submit" disabled={submitting} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-signal px-6 py-3.5 text-[1rem] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(255,77,46,0.65)] transition-colors hover:bg-signal-dim disabled:opacity-60">
              {submitting ? <><Loader2 className="size-4 animate-spin" /> Saving…</> : step === 2 ? <>Continue to Book My Call <ArrowRight className="size-4" /></> : <>Continue <ArrowRight className="size-4" /></>}
            </button>
          </div>
          <p className="flex items-center justify-center gap-1.5 text-[0.78rem] text-ink-faint">
            <Lock className="size-3.5" /> Free audit. No obligation. We never sell your information.
          </p>
        </form>
      ) : step === 4 ? (
        <div className="mt-5">
          <p className="flex items-start gap-3 text-[0.98rem] leading-relaxed text-ink-soft">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-good" aria-hidden />
            <span>
              Thanks, {f.firstName.trim()}. Your call is on the calendar. Google emails you the invitation and video-call link, so accept it to keep the time on your calendar.
            </span>
          </p>
          <h3 className="mt-6 font-display text-[1.05rem] font-bold text-ink">What happens next</h3>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-[0.95rem] leading-relaxed text-ink-soft">
            <li>Before your call, we run your free audit: your {f.noWebsite ? "Google and local presence" : "website, Google and local presence"}, AI search visibility and nearby competitors.</li>
            <li>On the call, we walk you through what we found and what we&rsquo;d fix first. No pressure, no obligation.</li>
          </ol>
          <p className="mt-6 text-[0.85rem] text-ink-faint">
            Need to change the time? Use the link in your Google invitation, or{" "}
            <a href={TEL_HREF} className="underline">call</a> or <a href={SMS_HREF} className="underline">text {PHONE_DISPLAY}</a>.
          </p>
        </div>
      ) : (
        <div className="mt-5">
          <p className="text-[0.95rem] leading-relaxed text-ink-soft">
            Thanks, {f.firstName.trim()}. Last step: pick a time below. We run your audit before the call, so it&rsquo;s only prepared once your call is booked.
          </p>

          {slots.status === "loading" && (
            <p className="mt-6 flex items-center gap-2 text-ink-soft"><Loader2 className="size-4 animate-spin" /> Checking real availability…</p>
          )}

          {(slots.status === "unconfigured" || slots.status === "error" || (slots.status === "ready" && slots.slots.length === 0)) && (
            <div className="mt-5">
              <div className="relative -mx-2 overflow-hidden rounded-2xl border border-border bg-white sm:mx-0">
                {!calendarLoaded && (
                  <p className="absolute inset-0 flex items-center justify-center gap-2 text-ink-soft"><Loader2 className="size-4 animate-spin" /> Loading available times…</p>
                )}
                <iframe
                  src={BOOKING_EMBED_URL}
                  title="Book your free 30-minute visibility call"
                  className="relative block h-[1150px] w-full sm:h-[680px]"
                  onLoad={() => setCalendarLoaded(true)}
                />
              </div>
              <p className="mt-2 text-center text-[0.8rem] text-ink-faint">
                Calendar not loading?{" "}
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline">
                  Open it in a new tab <ExternalLink className="size-3" />
                </a>
              </p>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-signal px-6 py-3.5 text-[1rem] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(255,77,46,0.65)] transition-colors hover:bg-signal-dim"
              >
                <CalendarCheck className="size-4" /> I&rsquo;ve Booked My Call
              </button>
              <p className="mt-4 text-center text-[0.85rem] leading-relaxed text-ink-soft">
                Can&rsquo;t find a time that works? <a href={TEL_HREF} className="font-semibold text-ink underline">Call</a> or{" "}
                <a href={SMS_HREF} className="font-semibold text-ink underline">text {PHONE_DISPLAY}</a> and we&rsquo;ll set one up.
              </p>
            </div>
          )}

          {slots.status === "ready" && slots.slots.length > 0 && (
            <>
              <div className="mt-6 -mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="tablist" aria-label="Choose a day">
                {byDay.map(([d]) => (
                  <button key={d} type="button" role="tab" aria-selected={activeDay === d} onClick={() => { setDay(d); setPicked(""); }} className={cn("shrink-0 rounded-xl border px-3.5 py-2.5 text-[0.88rem] font-semibold transition-colors", activeDay === d ? "border-signal bg-signal text-white" : "border-border bg-paper-alt text-ink hover:border-border-strong")}>
                    {d}
                  </button>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Choose a time">
                {(byDay.find(([d]) => d === activeDay)?.[1] ?? []).map((s) => (
                  <button key={s} type="button" role="radio" aria-checked={picked === s} onClick={() => setPicked(s)} className={cn("rounded-xl border px-2 py-2.5 text-[0.9rem] font-semibold transition-colors", picked === s ? "border-signal bg-signal-soft text-ink ring-2 ring-signal/40" : "border-border bg-white text-ink hover:border-border-strong")}>
                    {timeFmt.format(new Date(s))}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[0.8rem] text-ink-faint">Times shown in Mountain Time.</p>
              {bookError && <p role="alert" className="mt-3 rounded-xl bg-bad/10 px-4 py-3 text-[0.88rem] text-bad">{bookError}</p>}
              <button type="button" disabled={!picked || booking} onClick={book} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-signal px-6 py-3.5 text-[1rem] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(255,77,46,0.65)] transition-colors hover:bg-signal-dim disabled:opacity-50">
                {booking ? <><Loader2 className="size-4 animate-spin" /> Booking…</> : <><CalendarCheck className="size-4" /> Book My Free Consultation</>}
              </button>
            </>
          )}

        </div>
      )}
    </div>
  );
}
