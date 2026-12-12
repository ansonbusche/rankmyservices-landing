"use client";

import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/config";

/**
 * Google Analytics 4, loaded only when NEXT_PUBLIC_GA_MEASUREMENT_ID is set
 * (Netlify environment variable). Nothing loads without it.
 *
 * Owner decision 2026-12-11: notice + opt-out, no blocking banner. So the tag
 * is skipped entirely when the browser sends Global Privacy Control or the
 * visitor has used the opt-out on /cookie-policy (same key the funnel uses).
 * Ad features are off: no Google signals, no ad personalization.
 *
 * window.dataLayer is created here, which is what src/lib/analytics.ts
 * pushes its events to (phone_clicked, text_clicked, lead_submitted, ...).
 */
export function Analytics() {
  if (!GA_MEASUREMENT_ID) return null;
  return (
    <Script
      id="ga4"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `(function(){var out=false;try{out=navigator.globalPrivacyControl===true||localStorage.getItem('rms_ad_optout')==='1'}catch(e){}
if(out)return;
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('js',new Date());
gtag('config','${GA_MEASUREMENT_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';document.head.appendChild(s);})();`,
      }}
    />
  );
}
