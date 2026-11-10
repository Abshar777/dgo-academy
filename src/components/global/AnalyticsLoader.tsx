"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { COOKIE_CONSENT_EVENT, getCookieConsent } from "@/lib/cookieConsent";

/* Loads Google Analytics only once the visitor has consented to analytics
   cookies (Accept All, or Manage Preferences with Analytics on) — per the
   Privacy & Cookie Policy's promise not to activate non-essential cookies
   without consent. */
export default function AnalyticsLoader() {
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);

  useEffect(() => {
    const check = () => setAnalyticsAllowed(getCookieConsent()?.analytics === true);
    check();
    window.addEventListener(COOKIE_CONSENT_EVENT, check);
    window.addEventListener("storage", check);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, check);
      window.removeEventListener("storage", check);
    };
  }, []);

  if (!analyticsAllowed) return null;

  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-EW5Z6RBZLC"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-EW5Z6RBZLC');
        `}
      </Script>
    </>
  );
}
