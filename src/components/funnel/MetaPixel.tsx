"use client";

import Script from "next/script";
import { META_PIXEL_ID } from "@/lib/config";
import { useEffect } from "react";
import { adTrackingOptedOut, captureAttribution, rememberFbclid } from "@/lib/funnel/client";

const PIXEL_ID = META_PIXEL_ID;

/**
 * Meta Pixel, loaded ONLY on the funnel routes (the main site is unaffected).
 * Honors the visitor's ad-tracking opt-out and Global Privacy Control: when
 * either is set, consent is revoked before init and nothing is sent.
 * PageView fires on load; ViewContent fires once per page view on the
 * landing page. Lead and Schedule are fired by the form after the server
 * confirms the save / booking — never here.
 */
export function MetaPixel({ viewContent = false }: { viewContent?: boolean }) {
  useEffect(() => {
    rememberFbclid();
    captureAttribution();
    if (!PIXEL_ID || !viewContent || adTrackingOptedOut()) return;
    // The inline snippet defines window.fbq (a queue) synchronously once it
    // runs; wait for it, then fire ViewContent exactly once for this mount.
    let tries = 0;
    const t = setInterval(() => {
      if (window.fbq || ++tries > 40) {
        clearInterval(t);
        window.fbq?.("track", "ViewContent", { content_name: "free_visibility_audit" });
      }
    }, 100);
    return () => clearInterval(t);
  }, [viewContent]);

  if (!PIXEL_ID) return null;

  return (
    <Script
      id="meta-pixel"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
(function(){var out=false;try{out=navigator.globalPrivacyControl===true||localStorage.getItem('rms_ad_optout')==='1'}catch(e){}
if(out){fbq('consent','revoke');}
fbq('init','${PIXEL_ID}');
if(!out){fbq('track','PageView');}})();`,
      }}
    />
  );
}
