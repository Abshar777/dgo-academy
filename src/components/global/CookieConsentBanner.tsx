"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import {
  OPEN_COOKIE_PREFERENCES_EVENT,
  getCookieConsent,
  saveCookieConsent,
} from "@/lib/cookieConsent";

/* Inline styles throughout: this site loads Bootstrap alongside Tailwind,
   and Bootstrap ships several `!important` utility classes (e.g. `.w-auto`)
   whose names collide with Tailwind's — Bootstrap wins regardless of our
   source order or specificity. Inline styles sidestep that entirely. */

const NAVY = "#172c45";
const MINT = "#bef1de";

type Prefs = { functional: boolean; analytics: boolean; marketing: boolean };

const DEFAULT_PREFS: Prefs = { functional: false, analytics: false, marketing: false };
const ALL_ON: Prefs = { functional: true, analytics: true, marketing: true };

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [managing, setManaging] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);

  /* Reads localStorage on mount to decide whether to show the banner —
     legitimate client-only sync, not derived state. */
  useEffect(() => {
    const existing = getCookieConsent();
    if (!existing) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
    } else {
      setPrefs({
        functional: existing.functional,
        analytics: existing.analytics,
        marketing: existing.marketing,
      });
    }

    const openPreferences = () => {
      setPrefs(getCookieConsent() ?? DEFAULT_PREFS);
      setManaging(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, openPreferences);
    return () => window.removeEventListener(OPEN_COOKIE_PREFERENCES_EVENT, openPreferences);
  }, []);

  const decide = (next: Prefs) => {
    saveCookieConsent(next);
    setPrefs(next);
    setManaging(false);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      style={{
        position: "fixed",
        zIndex: 9999,
        bottom: 20,
        right: 20,
        width: "min(360px, calc(100vw - 40px))",
        fontFamily: "var(--default-font, 'Manrope', sans-serif)",
      }}
    >
      <div
        style={{
          backgroundColor: NAVY,
          color: "#fff",
          borderRadius: 16,
          boxShadow: "0 20px 45px rgba(0,0,0,0.35)",
          border: "1px solid rgba(255,255,255,0.08)",
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "20px 20px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <span
              aria-hidden
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                height: 28,
                width: 28,
                borderRadius: "999px",
                backgroundColor: `${MINT}1f`,
                color: MINT,
                fontSize: 15,
                flexShrink: 0,
              }}
            >
              🍪
            </span>
            <p style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: 0.2, margin: 0 }}>
              We value your privacy
            </p>
          </div>

          <p style={{ fontSize: 12.5, lineHeight: 1.6, opacity: 0.78, margin: 0 }}>
            We use cookies to operate our site properly and understand visitor usage. Accept all,
            reject non-essential, or manage your preferences. See our{" "}
            <a href="/privacy-policy" style={{ color: MINT, textDecoration: "underline", textUnderlineOffset: 2 }}>
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="/privacy-policy#cookies" style={{ color: MINT, textDecoration: "underline", textUnderlineOffset: 2 }}>
              Cookie Policy
            </a>
            .
          </p>

          {managing && (
            <div
              style={{
                marginTop: 14,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                borderRadius: 12,
                padding: 14,
                backgroundColor: "rgba(255,255,255,0.05)",
                maxHeight: 220,
                overflowY: "auto",
              }}
            >
              <PrefToggle label="Strictly Necessary" description="Always active — required for the site to function." checked disabled />
              <PrefToggle
                label="Functional"
                description="Remembers your preferences and settings."
                checked={prefs.functional}
                onChange={(v) => setPrefs((p) => ({ ...p, functional: v }))}
              />
              <PrefToggle
                label="Analytics & Performance"
                description="Helps us understand site usage to improve it."
                checked={prefs.analytics}
                onChange={(v) => setPrefs((p) => ({ ...p, analytics: v }))}
              />
              <PrefToggle
                label="Marketing & Advertising"
                description="Used to make communications more relevant."
                checked={prefs.marketing}
                onChange={(v) => setPrefs((p) => ({ ...p, marketing: v }))}
              />
            </div>
          )}

          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
            {managing ? (
              <button
                type="button"
                onClick={() => decide(prefs)}
                style={buttonPrimaryStyle}
              >
                Save Preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => decide(ALL_ON)}
                style={buttonPrimaryStyle}
              >
                Accept All
              </button>
            )}

            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="button"
                onClick={() => decide(DEFAULT_PREFS)}
                style={buttonSecondaryStyle}
              >
                Reject Non-Essential
              </button>
              {!managing && (
                <button
                  type="button"
                  onClick={() => setManaging(true)}
                  style={buttonSecondaryStyle}
                >
                  Manage
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const buttonPrimaryStyle: CSSProperties = {
  width: "100%",
  padding: "10px 0",
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  backgroundColor: MINT,
  color: NAVY,
  border: "none",
  cursor: "pointer",
};

const buttonSecondaryStyle: CSSProperties = {
  flex: 1,
  padding: "8px 0",
  borderRadius: 8,
  fontSize: 12.5,
  fontWeight: 500,
  backgroundColor: "transparent",
  color: "#fff",
  border: "1px solid rgba(255,255,255,0.18)",
  cursor: "pointer",
};

function PrefToggle({
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange?: (v: boolean) => void;
}) {
  return (
    <label
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12,
        opacity: disabled ? 0.6 : 1,
        cursor: disabled ? "default" : "pointer",
      }}
    >
      <span>
        <span style={{ display: "block", fontSize: 12, fontWeight: 600, lineHeight: 1.3 }}>{label}</span>
        <span style={{ display: "block", fontSize: 11, marginTop: 2, lineHeight: 1.3, opacity: 0.7 }}>
          {description}
        </span>
      </span>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        style={{ marginTop: 2, height: 16, width: 16, flexShrink: 0, accentColor: MINT }}
      />
    </label>
  );
}
