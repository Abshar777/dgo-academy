"use client";

import { OPEN_COOKIE_PREFERENCES_EVENT } from "@/lib/cookieConsent";

/* Lets a visitor reopen the cookie banner to review or change their choice
   at any time, per the Cookie Policy's "manage your preferences" promise. */
export default function CookiePreferencesLink() {
  return (
    <li>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES_EVENT));
        }}
      >
        cookie preferences
      </a>
    </li>
  );
}
