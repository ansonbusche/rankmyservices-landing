"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CalendarDays, CheckCircle2, MessageSquare, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button, LinkButton } from "@/components/ui/Button";
import { MEETING_URL, PHONE_DISPLAY, PHONE_E164, REPLY_PROMISE } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

// Lead form, submitted to Netlify Forms as "get-started". The matching
// hidden form in public/__forms.html registers these field names at build
// time: keep the two in step. Email alerts for new submissions are switched
// on in Netlify (Site configuration → Forms → Form notifications).
const FORM_NAME = "get-started";
const TEL_HREF = `tel:${PHONE_E164}`;
const SMS_HREF = `sms:${PHONE_E164}`;

const GOALS = [
  "Rank higher on Google",
  "Show up in AI search (ChatGPT, etc.)",
  "Google Business Profile / Maps",
  "A new or better website",
  "Not sure yet",
] as const;

const CURRENT_SETUP = [
  "Nothing yet",
  "A website, no marketing",
  "Website plus some SEO or ads",
  "Working with another agency",
] as const;

const CONTACT_METHODS = ["Call", "Text", "Email"] as const;

// Optional. Analytics undercount AI-assisted discovery, so we ask.
const LEAD_SOURCES = [
  "Search engine (Google, Bing)",
  "AI assistant (ChatGPT, Gemini, Perplexity, Copilot)",
  "Google Maps",
  "Friend or colleague",
  "Social media",
  "Other",
] as const;

function encode(data: Record<string, string>) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join("&");
}

const input =
  "w-full rounded-xl border border-border-on-dark bg-white/[0.06] px-4 py-3 text-[0.95rem] text-cream-on-dark placeholder:text-cream-on-dark-soft/60 outline-none focus:border-signal";
const legend = "mb-2.5 text-[0.88rem] font-semibold text-cream-on-dark";
const chip =
  "cursor-pointer rounded-full border border-border-on-dark px-3.5 py-2 text-[0.85rem] text-cream-on-dark-soft transition-colors hover:border-cream-on-dark/50 has-[:checked]:border-signal has-[:checked]:bg-signal/15 has-[:checked]:text-cream-on-dark has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-signal";

export function BookingCTA() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [firstName, setFirstName] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const name = get("name");
    const data: Record<string, string> = {
      "form-name": FORM_NAME,
      "bot-field": get("bot-field"),
      name,
      phone: get("phone"),
      email: get("email"),
      website: get("website"),
      goals: fd.getAll("goals").map(String).join(", "),
      current_setup: get("current_setup"),
      contact_method: get("contact_method"),
      message: get("message"),
      how_did_you_hear: get("how_did_you_hear"),
      contact_consent: fd.get("contact_consent") ? "yes" : "no",
    };

    setStatus("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      if (!res.ok) throw new Error("Form submission failed");
      // Fired only after the form was accepted: this is the conversion.
      trackEvent("lead_submitted", {
        goals: data.goals,
        contact_method: data.contact_method,
        how_did_you_hear: data.how_did_you_hear,
      });
      setFirstName(name.split(" ")[0] ?? "");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="book" aria-label="Contact Rank My Services" className="relative overflow-hidden border-t border-night-soft bg-night py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="beacon-sweep opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_100%,rgba(255,77,46,0.2),transparent_70%)]" />
      </div>

      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="font-display text-[2.1rem] font-bold leading-[1.06] tracking-tight text-cream-on-dark sm:text-[2.9rem]">
              The question isn’t whether people will ask AI who to
              hire.
              <br />
              It’s whether AI will know to{" "}
              <span className="font-bold text-signal">recommend you.</span>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mx-auto mt-5 max-w-lg text-[1.02rem] leading-relaxed text-cream-on-dark-soft">
              Interested? Call or text us, or book a Google Meet call at a time
              that suits you. Prefer we reach out? Answer a few quick questions below.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row">
            <LinkButton
              href={TEL_HREF}
              variant="primary"
              showArrow={false}
              className="flex-1 py-4 text-[1rem]"
            >
              <Phone className="size-4" aria-hidden="true" />
              Call {PHONE_DISPLAY}
            </LinkButton>
            <LinkButton
              href={SMS_HREF}
              variant="outline-on-dark"
              showArrow={false}
              className="flex-1 py-4 text-[1rem]"
            >
              <MessageSquare className="size-4" aria-hidden="true" />
              Text us
            </LinkButton>
          </div>
          <div className="mx-auto mt-3 flex max-w-xl">
            <LinkButton
              href={MEETING_URL}
              target="_blank"
              rel="noopener"
              variant="outline-on-dark"
              showArrow={false}
              className="flex-1 py-4 text-[1rem]"
            >
              <CalendarDays className="size-4" aria-hidden="true" />
              Book a Google Meet call
            </LinkButton>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="mx-auto mt-12 max-w-3xl rounded-3xl glass-dark p-6 backdrop-blur-sm sm:p-8">
            {status === "sent" ? (
              <div className="py-8 text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-good/15 text-good">
                  <CheckCircle2 className="size-6" />
                </span>
                <h3 className="mt-4 font-display text-[1.4rem] font-bold text-cream-on-dark">
                  Got it{firstName ? `, ${firstName}` : ""}. We&rsquo;ll be in touch.
                </h3>
                <p className="mx-auto mt-2 max-w-md text-[0.95rem] leading-relaxed text-cream-on-dark-soft">
                  {REPLY_PROMISE} Want to talk sooner? Call or text{" "}
                  <a href={TEL_HREF} className="font-semibold text-signal">
                    {PHONE_DISPLAY}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form
                name={FORM_NAME}
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                className="space-y-7"
              >
                <div>
                  <h3 className="font-display text-[1.35rem] font-bold text-cream-on-dark">
                    Tell us about your business
                  </h3>
                  <p className="mt-1 text-[0.9rem] text-cream-on-dark-soft">
                    Takes about a minute. We&rsquo;ll reach out the way you prefer.
                  </p>
                </div>

                <input type="hidden" name="form-name" value={FORM_NAME} />
                <p className="hidden">
                  <label>
                    Don&rsquo;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lead-name" className="mb-1.5 block text-[0.85rem] font-medium text-cream-on-dark">Your name (required)</label>
                    <input id="lead-name" name="name" type="text" required autoComplete="name" placeholder="First and last name" className={input} />
                  </div>
                  <div>
                    <label htmlFor="lead-phone" className="mb-1.5 block text-[0.85rem] font-medium text-cream-on-dark">Phone number (required)</label>
                    <input
                      id="lead-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(555) 555-5555"
                      pattern="[^0-9]*([0-9][^0-9]*){10,}"
                      title="Please enter a phone number with at least 10 digits."
                      className={input}
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-email" className="mb-1.5 block text-[0.85rem] font-medium text-cream-on-dark">Email (required)</label>
                    <input id="lead-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={input} />
                  </div>
                  <div>
                    <label htmlFor="lead-website" className="mb-1.5 block text-[0.85rem] font-medium text-cream-on-dark">Website (optional)</label>
                    <input id="lead-website" name="website" type="text" autoComplete="url" placeholder="yourbusiness.com" className={input} />
                  </div>
                </div>

                <fieldset>
                  <legend className={legend}>What are you looking to get done?</legend>
                  <div className="flex flex-wrap gap-2">
                    {GOALS.map((g) => (
                      <label key={g} className={chip}>
                        <input type="checkbox" name="goals" value={g} className="sr-only" />
                        {g}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className={legend}>What do you have in place now?</legend>
                  <div className="flex flex-wrap gap-2">
                    {CURRENT_SETUP.map((c) => (
                      <label key={c} className={chip}>
                        <input type="radio" name="current_setup" value={c} className="sr-only" />
                        {c}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="lead-message" className={cn(legend, "block")}>
                    Anything else we should know? <span className="font-normal text-cream-on-dark-soft">(optional)</span>
                  </label>
                  <textarea
                    id="lead-message"
                    name="message"
                    rows={3}
                    placeholder="Your trade, service area, what's not working…"
                    className={cn(input, "resize-none")}
                  />
                </div>

                <fieldset>
                  <legend className={legend}>Best way to reach you?</legend>
                  <div className="flex flex-wrap gap-2">
                    {CONTACT_METHODS.map((m, i) => (
                      <label key={m} className={chip}>
                        <input type="radio" name="contact_method" value={m} defaultChecked={i === 0} className="sr-only" />
                        {m}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="lead-source" className={cn(legend, "block")}>
                    How did you hear about us? <span className="font-normal text-cream-on-dark-soft">(optional)</span>
                  </label>
                  <select id="lead-source" name="how_did_you_hear" defaultValue="" className={cn(input, "appearance-none")}>
                    <option value="">Choose one</option>
                    {LEAD_SOURCES.map((s) => (
                      <option key={s} value={s} className="text-ink">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-3 text-[0.85rem] leading-relaxed text-cream-on-dark-soft">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      name="contact_consent"
                      value="yes"
                      className="mt-0.5 size-6 shrink-0 accent-[var(--color-signal)]"
                    />
                    <span>
                      Optional: I agree that Rank My Services may call or text me at the number above about my
                      enquiry. Message and data rates may apply. Reply STOP to opt out. This is not required to
                      send the form.
                    </span>
                  </label>
                  <p>
                    By sending this form you agree that we use these details to reply to your enquiry, as described
                    in our{" "}
                    <Link href="/privacy" className="underline underline-offset-2 hover:text-cream-on-dark">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>

                {status === "error" && (
                  <p role="alert" className="text-[0.88rem] text-bad">
                    Something went wrong sending that. Try again, or just call
                    or text us at {PHONE_DISPLAY}.
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={status === "sending"}
                  showArrow={status !== "sending"}
                  className="w-full py-4 text-[1rem] disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send, and we’ll reach out"}
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
