import raw from "./privacyPolicyBlocks.json";

export type PolicyBlock =
  | { type: "h3"; text: string }
  | { type: "h4"; text: string; id?: string | null }
  | { type: "h5"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

/* Parsed from "PRIVACY AND COOKIE POLICY_new_d.docx" — 76 numbered sections
   (incl. the Cookies & Tracking Technologies part) covering both the privacy
   policy and cookie policy in one document. */
export const PRIVACY_POLICY_CONTENT = raw as PolicyBlock[];

export const PRIVACY_POLICY_EMAIL = "info@dgoacademy.com";
