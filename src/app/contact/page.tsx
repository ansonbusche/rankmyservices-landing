import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_EMAIL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/config";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";

const title = "Contact Us: Book an SEO & AI Visibility Call";
const description =
  "Talk to RankMyServices about SEO and AI search visibility. Call 385-503-3839, email us, or send us a message.";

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
      <Navbar light />
      <main className="flex-1 bg-paper pb-24 pt-40 sm:pt-48">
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
              {PHONE_DISPLAY}
            </a>
          </div>

          <div className="mt-10">
            <ContactForm />
          </div>
        </div>
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}
