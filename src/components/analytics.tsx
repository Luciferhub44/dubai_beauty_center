"use client";

import Script from "next/script";
import { useEffect } from "react";

/**
 * GA4 + Meta Pixel, activated by env vars in Vercel:
 *   NEXT_PUBLIC_GA_ID        e.g. G-XXXXXXXXXX
 *   NEXT_PUBLIC_META_PIXEL_ID
 * Conversion events: booksy_click, training_lead, patient_lead, quiz_complete.
 * Funnels dispatch window "dbc-track" events; Booksy links are tracked by href.
 */
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  window.gtag?.("event", event, params);
  window.fbq?.("trackCustom", event, params);
}

export default function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (a && a.href.includes("booksy.com")) track("booksy_click", { href: a.href });
      if (a && a.href.includes("wa.me")) track("whatsapp_click");
    };
    const onTrack = (e: Event) => {
      const detail = (e as CustomEvent).detail || {};
      track(detail.event || "custom", detail);
      if (detail.event === "training_lead" || detail.event === "patient_lead") {
        window.fbq?.("track", "Lead", detail);
      }
    };
    document.addEventListener("click", onClick);
    window.addEventListener("dbc-track", onTrack);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("dbc-track", onTrack);
    };
  }, []);

  return (
    <>
      {ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}
          </Script>
        </>
      )}
      {pixel && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixel}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
