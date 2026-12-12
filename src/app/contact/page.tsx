import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone, CalendarDays } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { ContactForm } from "@/components/ContactForm";
import { BUSINESS_HOURS, CONTACT_EMAIL, GBP_URL, PHONE_DISPLAY, PHONE_E164, REPLY_PROMISE, MEETING_URL } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

const title = "Contact Us: Call, Text or Message About SEO & AI Search";
const description =
  `Talk to Rank My Services about SEO and AI search visibility. Call or text ${PHONE_DISPLAY}, email us, or send us a message.`;

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title,
  description,
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/contact", name: title, description, type: "ContactPage" }),
          breadcrumbSchema([{ name: "Contact", path: "/contact" }])
        )}
      />
      <Navbar light ctaHref="/#book" />
      <main id="main" className="flex-1 bg-paper pb-24 pt-40 sm:pt-48">
        <div className="container-page max-w-xl">
          <h1 className="font-display text-[2.2rem] font-bold tracking-tight text-ink sm:text-[2.8rem]">
            Get in touch
          </h1>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">
            Send us a message and we&rsquo;ll reply from {CONTACT_EMAIL}, or
            reach us directly below.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-signal-dim"
            >
              <Mail className="size-4" />
              {CONTACT_EMAIL}
            </a>
            <a
              href={`tel:${PHONE_E164}`}
              className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-signal-dim"
            >
              <Phone className="size-4" />
              {PHONE_DISPLAY} (call or text)
            </a>
            <a
              href={MEETING_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-signal-dim"
            >
              <CalendarDays className="size-4" />
              Book a Google Meet call
            </a>
            <a
              href={GBP_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-signal-dim"
            >
              <MapPin className="size-4" />
              Find us on Google
            </a>
          </div>

          <p className="mt-5 text-[0.98rem] font-medium text-ink">
            {REPLY_PROMISE} Office hours: {BUSINESS_HOURS.display}.
          </p>

          <div className="mt-10">
            <ContactForm />
          </div>

          <section className="mt-14">
            <h2 className="font-display text-[1.4rem] font-bold tracking-tight text-ink">
              What happens after you reach out
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-[0.98rem] leading-relaxed text-ink-soft">
              <li>We reply by email or phone within one business day to set up a short call at a time that suits you.</li>
              <li>
                On the call we look at how your business currently shows up in Google and in AI
                assistants such as ChatGPT, and which customers you want more of.
              </li>
              <li>
                If one of our plans fits, we explain which one and why. If none does, we tell you
                that instead.
              </li>
            </ol>
          </section>

          <section className="mt-10">
            <h2 className="font-display text-[1.4rem] font-bold tracking-tight text-ink">
              Helpful to have ready
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.98rem] leading-relaxed text-ink-soft">
              <li>Your website address and the services that matter most to your business.</li>
              <li>The towns or regions you actually serve.</li>
              <li>A few competitors you often lose jobs to, if you know them.</li>
            </ul>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-ink-soft">
              Prefer to compare plans first? See our{" "}
              <Link href="/services/search-optimization" className="font-semibold text-signal-dim underline underline-offset-2">
                SEO &amp; AI search plans and pricing
              </Link>{" "}
              or{" "}
              <Link href="/utah" className="font-semibold text-signal-dim underline underline-offset-2">
                how we work with Utah businesses
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}
