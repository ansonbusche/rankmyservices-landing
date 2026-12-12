"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BRAND_WORDMARK, NAV_LINKS, PRIMARY_CTA_SHORT, SERVICE_NAV } from "@/lib/config";
import { CtaLink } from "@/components/ui/CtaLink";
import { cn } from "@/lib/utils";

// `hub` swaps the site links for the service category pills and pins the bar
// dark, matching the approved services-hub mockup. The pills only fit from lg
// up; below that ServiceTabs renders them as a scrollable strip under the bar.
export function Navbar({
  hub = false,
  light = false,
  ctaHref = "#book",
  activeSlug,
}: {
  hub?: boolean;
  /** Page starts on a light background: use dark text before scrolling. */
  light?: boolean;
  /** Where the main button goes. Pages without the contact section pass "/#book". */
  ctaHref?: string;
  activeSlug?: string;
} = {}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Escape closes the phone menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;
  // Hub pages keep a permanently dark bar, so content-aware theming is off.
  const onDark = hub || solid || !light;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        hub
          ? "border-b border-white/10 bg-night/70 shadow-[inset_0_-1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl backdrop-saturate-150"
          : solid
            ? "px-3 pt-3 sm:px-4"
            : "border-b border-transparent bg-transparent"
      )}
    >
      {/* Scrolled: the bar lifts off the page into a floating glass pill. */}
      <nav
        className={cn(
          "flex items-center justify-between transition-all duration-300",
          !hub && solid
            ? "glass-dark mx-auto h-[60px] max-w-[1180px] rounded-full bg-night/75 px-4 sm:px-6"
            : "container-page h-[72px]"
        )}
      >
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2.5 transition-colors",
            onDark ? "text-cream-on-dark" : "text-ink"
          )}
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-signal text-[0.7rem] font-black text-ink">
            R
          </span>
          <span className="font-display text-[1.05rem] font-extrabold tracking-tight">
            {BRAND_WORDMARK}
          </span>
        </Link>

        {hub ? (
          <div className="hidden items-center gap-2 lg:flex">
            {SERVICE_NAV.map((item) => {
              const active = (item.match as readonly string[]).includes(activeSlug ?? "");
              return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-full border px-4 py-2 font-display text-[0.92rem] font-bold tracking-tight transition-colors",
                  active
                    ? "border-signal-dim bg-signal-dim text-white"
                    : "border-transparent text-cream-on-dark-soft hover:border-border-on-dark hover:text-cream-on-dark"
                )}
              >
                {item.label}
              </Link>
              );
            })}
          </div>
        ) : (
          <div className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "whitespace-nowrap text-[0.92rem] font-medium transition-colors",
                  onDark
                    ? "text-cream-on-dark-soft hover:text-cream-on-dark"
                    : "text-ink-soft hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}

        <div className="hidden lg:block">
          <CtaLink
            href={ctaHref}
            event="hero_cta_clicked"
            variant="primary"
            className="px-5 py-2.5 text-[0.85rem]"
          >
            {PRIMARY_CTA_SHORT}
          </CtaLink>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "flex size-10 items-center justify-center rounded-full border lg:hidden",
            onDark ? "border-border-on-dark text-cream-on-dark" : "border-border text-ink"
          )}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className={cn("glass px-6 pb-8 pt-4 md:hidden", hub ? "" : "mx-auto mt-2 max-w-[1180px] rounded-3xl")}>
          <div className="flex flex-col gap-1">
            {hub && (
              <Link
                href="/services"
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-[1.02rem] font-medium text-ink-soft hover:bg-paper-alt hover:text-ink"
              >
                All Services
              </Link>
            )}
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-[1.02rem] font-medium text-ink-soft hover:bg-paper-alt hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <CtaLink
            href={ctaHref}
            event="hero_cta_clicked"
            variant="primary"
            className="mt-4 w-full"
          >
            {PRIMARY_CTA_SHORT}
          </CtaLink>
        </div>
      )}
    </header>
  );
}
