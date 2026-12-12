import Link from "next/link";
import { BRAND_NAME, BRAND_WORDMARK, BUSINESS_HOURS, COMPANY_PROFILES, PHONE_DISPLAY, TEL_HREF } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-night-soft bg-night py-12">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5 text-cream-on-dark">
            <span className="flex size-7 items-center justify-center rounded-full bg-signal text-[0.65rem] font-black text-ink">
              R
            </span>
            <span className="font-display text-[1rem] font-extrabold tracking-tight">{BRAND_WORDMARK}</span>
          </div>

          <div className="-my-1 flex flex-wrap items-center gap-x-6 text-[0.9rem] text-cream-on-dark-soft sm:text-[0.85rem]">
            <Link href="/services" className="py-2 hover:text-cream-on-dark">Services</Link>
            <Link href="/services/seo" className="py-2 hover:text-cream-on-dark">SEO Services</Link>
            <Link href="/utah" className="py-2 hover:text-cream-on-dark">Utah SEO &amp; AI Search</Link>
            <Link href="/american-fork" className="py-2 hover:text-cream-on-dark">American Fork</Link>
            <Link href="/utah#towns" className="py-2 hover:text-cream-on-dark">Utah Towns</Link>
            <Link href="/guides" className="py-2 hover:text-cream-on-dark">Guides</Link>
            <Link href="/faq" className="py-2 hover:text-cream-on-dark">FAQ</Link>
            <Link href="/about" className="py-2 hover:text-cream-on-dark">About</Link>
            <Link href="/privacy" className="py-2 hover:text-cream-on-dark">Privacy Policy</Link>
            <Link href="/terms" className="py-2 hover:text-cream-on-dark">Terms</Link>
            <Link href="/cookie-policy" className="py-2 hover:text-cream-on-dark">Cookie Policy</Link>
            <Link href="/service-terms" className="py-2 hover:text-cream-on-dark">Service Terms &amp; Refund Policy</Link>
            <Link href="/accessibility" className="py-2 hover:text-cream-on-dark">Accessibility</Link>
            <Link href="/contact" className="py-2 hover:text-cream-on-dark">Contact</Link>
            {COMPANY_PROFILES.map((p) => (
              <a
                key={p.href}
                href={p.href}
                target="_blank"
                rel="noopener"
                className="py-2 hover:text-cream-on-dark"
              >
                {p.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-border-on-dark pt-6">
          <p className="max-w-3xl text-[0.78rem] leading-relaxed text-cream-on-dark-soft">
            AI-generated recommendations vary by model, prompt, user context,
            location, and available information. We do not guarantee
            placement or rankings on third-party AI platforms.
          </p>
          <p className="mt-3 text-[0.78rem] text-cream-on-dark-soft">
            &copy; {year} {BRAND_NAME} &middot; American Fork, Utah &middot;{" "}
            <a href={TEL_HREF} className="hover:text-cream-on-dark">{PHONE_DISPLAY}</a> &middot; {BUSINESS_HOURS.display}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
