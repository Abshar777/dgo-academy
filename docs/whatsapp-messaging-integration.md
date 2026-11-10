# WhatsApp Messaging Integration (Creatyvot → Meta Cloud API)

Portable guide for sending a WhatsApp message to a user **after a server-side
event** (typically a completed web form). Provider is **Creatyvot**, a drop-in
proxy for the official [WhatsApp Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api):
same paths, bodies, and responses as Meta — only the **host** and **auth token**
differ.

This document is the **integration part only** and is framework-portable. Code
samples use TypeScript + Next.js App Router, but the core `whatsapp.ts` module is
plain `fetch` and runs anywhere Node/edge `fetch` exists.

---

## 0. The one rule that decides everything: template vs free text

WhatsApp does **not** let you send arbitrary text to a user just because they
submitted a form.

- **Free-form text** is only allowed inside a **24-hour customer-service window**
  that opens **after the user messages your business first**. A form submit does
  **not** open this window.
- The **first** outbound message to a fresh contact **must be a pre-approved
  template** (Meta reviews template content; approval takes minutes to hours).

**Practical rule:** on a form submit, send a **template**. Only after the user
replies may you send free text. Build both; use the template for first contact.

---

## 1. Prerequisites (what you must have)

| Thing | Example | Secret? | Where to get it |
|---|---|---|---|
| API key | `wc_xxxxxxxxxxxxxxxx` | **YES — server only** | Creatyvot dashboard |
| Phone Number ID | `387898334402613` | No | Creatyvot / Meta resource IDs |
| WABA ID | `317812634748701` | No | Creatyvot / Meta resource IDs |
| Base URL | `https://connect.creatyvot.com/v25.0` | No | Creatyvot docs |
| Approved template | name + language + variable count | No | WhatsApp Manager → Message Templates |

> **Auth note:** the Bearer token is your **Creatyvot API key** (`wc_...`), *not* a
> Meta access token. Everything else is identical to Meta's Cloud API.

Only Graph **v25.0** is supported. Blocked paths: `oauth`, `me`, `debug_token`.
Rate limit: ~1000 req/min per key; errors come back Meta-shaped (429 etc.).

---

## 2. Environment variables

The API key must **never** reach the browser. Keep everything server-side.

`.env.local` (and make sure `.env*` is gitignored):

```bash
WHATSAPP_BASE_URL=https://connect.creatyvot.com/v25.0
WHATSAPP_API_KEY=wc_xxxxxxxxxxxxxxxx
WHATSAPP_PHONE_NUMBER_ID=387898334402613
WHATSAPP_WABA_ID=317812634748701

# Template used for first contact
WHATSAPP_TEMPLATE_NAME=delta_enquiry_received
WHATSAPP_TEMPLATE_LANG=en_US
```

Do **not** prefix these with `NEXT_PUBLIC_` (that would expose them to the client).

---

## 3. Core module — `lib/whatsapp.ts` (framework-agnostic)

Copy this file as-is into any project. It depends only on global `fetch` and the
env vars above.

```ts
// lib/whatsapp.ts — server-only. Never import this into client code.

const BASE_URL = process.env.WHATSAPP_BASE_URL!;
const API_KEY = process.env.WHATSAPP_API_KEY!;
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID!;

type WhatsAppResult =
  | { ok: true; messageId: string; raw: unknown }
  | { ok: false; error: string; code?: number; raw?: unknown };

/**
 * Normalize a phone number to E.164 digits with no leading "+".
 * Accepts things like "+971 50 752 8009", "0501234567", "971501234567".
 * Pass a defaultCountryCode (digits, no +) to prepend when the number is
 * given in local form. Meta accepts the number with or without a leading "+".
 */
export function toE164(
  raw: string,
  defaultCountryCode?: string
): string {
  let digits = (raw || "").replace(/\D/g, "");
  // strip a single leading 0 (local trunk prefix) before adding a country code
  if (defaultCountryCode && digits.startsWith("0")) {
    digits = digits.replace(/^0+/, "");
  }
  if (defaultCountryCode && !digits.startsWith(defaultCountryCode)) {
    digits = defaultCountryCode + digits;
  }
  return digits;
}

async function post(body: Record<string, unknown>): Promise<WhatsAppResult> {
  try {
    const res = await fetch(`${BASE_URL}/${PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      // Meta-shaped error: { error: { message, type, code, fbtrace_id } }
      const err = (data as any)?.error;
      return {
        ok: false,
        error: err?.message || `HTTP ${res.status}`,
        code: err?.code,
        raw: data,
      };
    }

    const messageId = (data as any)?.messages?.[0]?.id ?? "";
    return { ok: true, messageId, raw: data };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

/**
 * Send an approved template. Use this for FIRST contact (form submit).
 * `bodyParams` fills the {{1}}, {{2}}... variables in the template BODY, in order.
 */
export function sendTemplate(opts: {
  to: string; // E.164 digits
  templateName: string;
  languageCode: string; // e.g. "en_US"
  bodyParams?: string[]; // maps to {{1}}, {{2}}, ...
}): Promise<WhatsAppResult> {
  const components =
    opts.bodyParams && opts.bodyParams.length
      ? [
          {
            type: "body",
            parameters: opts.bodyParams.map((text) => ({ type: "text", text })),
          },
        ]
      : [];

  return post({
    messaging_product: "whatsapp",
    to: opts.to,
    type: "template",
    template: {
      name: opts.templateName,
      language: { code: opts.languageCode },
      ...(components.length ? { components } : {}),
    },
  });
}

/**
 * Send free-form text. ONLY works inside the 24h window (after the user has
 * messaged you). Do not use for first contact — Meta will reject it.
 */
export function sendText(opts: {
  to: string;
  body: string;
}): Promise<WhatsAppResult> {
  return post({
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: opts.to,
    type: "text",
    text: { body: opts.body },
  });
}
```

---

## 4. Server endpoint — `app/api/lead/route.ts` (Next.js App Router)

The browser calls this; the key stays on the server.

```ts
// app/api/lead/route.ts
import { NextResponse } from "next/server";
import { sendTemplate, toE164 } from "@/lib/whatsapp";

export const runtime = "nodejs"; // ensure server runtime (has env + fetch)

export async function POST(req: Request) {
  try {
    const { firstName, phone, countryCode } = await req.json();

    if (!firstName || !phone) {
      return NextResponse.json(
        { ok: false, error: "Missing firstName or phone" },
        { status: 400 }
      );
    }

    // countryCode like "971" (no +). Omit if the phone already includes it.
    const to = toE164(phone, countryCode);

    const result = await sendTemplate({
      to,
      templateName: process.env.WHATSAPP_TEMPLATE_NAME!,
      languageCode: process.env.WHATSAPP_TEMPLATE_LANG!,
      bodyParams: [firstName], // fills {{1}}
    });

    if (!result.ok) {
      // Log server-side; don't leak provider internals to the client.
      console.error("WhatsApp send failed:", result);
      return NextResponse.json(
        { ok: false, error: "Message could not be sent" },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, messageId: result.messageId });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }
}
```

> **Other frameworks:** the same `lib/whatsapp.ts` works from an Express handler,
> a serverless function, a cron job, etc. Only this thin HTTP wrapper changes.

---

## 5. Client call (from the form's submit handler)

```ts
// inside your form's onSubmit, after your existing validation/logging
await fetch("/api/lead", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    firstName: formData.fname,
    phone: formData.phone,     // digits the user typed
    countryCode: phoneCode.replace("+", ""), // e.g. "971"
  }),
});
```

The client never sees the API key, the template name, or the provider — it only
talks to your own `/api/lead`.

---

## 6. Message copy

### Template (submit this in WhatsApp Manager → Message Templates)

- **Name:** `delta_enquiry_received`
- **Category:** **Utility** (confirmation, not promotion → faster approval)
- **Language:** English (US) — `en_US`
- **Body** (one variable, `{{1}}` = first name):

```
Hi {{1}}, thank you for contacting DGO Academy.

We've received your enquiry and one of our mentors will reach out to you shortly. Meanwhile, feel free to reply here with any questions.
```

- **Footer:** `DGO Academy`
- **Sample value for {{1}}:** `Vaishak`

### Normal / free-text (only inside the 24h window)

```
Hi Vaishak, thanks for contacting DGO Academy!
We've received your enquiry and our team will get back to you shortly.
If it's urgent, reply here or call +971 50 752 8009.
```

---

## 7. Raw API reference (for debugging / non-JS callers)

Send template:

```bash
curl -X POST "$WHATSAPP_BASE_URL/$WHATSAPP_PHONE_NUMBER_ID/messages" \
  -H "Authorization: Bearer $WHATSAPP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "messaging_product": "whatsapp",
    "to": "9715XXXXXXXX",
    "type": "template",
    "template": {
      "name": "delta_enquiry_received",
      "language": { "code": "en_US" },
      "components": [
        { "type": "body", "parameters": [ { "type": "text", "text": "Vaishak" } ] }
      ]
    }
  }'
```

Send text (24h window only):

```bash
curl -X POST "$WHATSAPP_BASE_URL/$WHATSAPP_PHONE_NUMBER_ID/messages" \
  -H "Authorization: Bearer $WHATSAPP_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "messaging_product": "whatsapp",
    "to": "9715XXXXXXXX",
    "type": "text",
    "text": { "body": "Hello!" }
  }'
```

List approved templates (uses **WABA ID**, not phone-number ID):

```bash
curl "$WHATSAPP_BASE_URL/$WHATSAPP_WABA_ID/message_templates?limit=10&status=APPROVED" \
  -H "Authorization: Bearer $WHATSAPP_API_KEY"
```

**Success response** (Meta format):

```json
{
  "messaging_product": "whatsapp",
  "contacts": [{ "input": "9715XXXXXXXX", "wa_id": "9715XXXXXXXX" }],
  "messages": [{ "id": "wamid.xxx" }]
}
```

**Error response** (Meta format):

```json
{
  "error": {
    "message": "Invalid API key",
    "type": "OAuthException",
    "code": 190,
    "fbtrace_id": "..."
  }
}
```

Common `code`s: `190` invalid/expired key · `131030` recipient not in allowed
list (unverified/test number) · `132xxx` template-related (name/lang/params
mismatch) · `131047` re-engagement needed (outside 24h window → use a template).

---

## 8. Testing without an approved template

Every WABA has the built-in `hello_world` template (`en_US`, **no variables**).
Wire against it first to confirm end-to-end delivery, then swap in your branded
template:

```env
WHATSAPP_TEMPLATE_NAME=hello_world
WHATSAPP_TEMPLATE_LANG=en_US
```

With `hello_world`, pass **no** `bodyParams` (it has no `{{1}}`).

> During Meta "development"/unverified status you can usually only message
> **test recipient numbers** you've added in the dashboard. Add your own number
> there to test.

---

## 9. Security & compliance checklist

- [ ] API key lives in a **server env var**; never `NEXT_PUBLIC_`, never in client code.
- [ ] `.env*` is gitignored; the key is **not** committed.
- [ ] If a key was ever pasted/shared, **rotate it**.
- [ ] All sends go through **your** server route — the browser never calls Creatyvot directly.
- [ ] Get user **opt-in** to be contacted on WhatsApp (a form checkbox is enough).
- [ ] Don't return raw provider errors to the client; log them server-side.
- [ ] Treat phone numbers as PII; don't put them in URLs/logs you don't control.
- [ ] Respect the 24h-window rule: **template first**, free text only after a reply.

---

## 10. Reusing in another project — the short version

1. Copy `lib/whatsapp.ts`.
2. Add the env vars from §2.
3. Add one server endpoint (§4) — or call `sendTemplate()` directly from wherever
   your server-side event fires.
4. Have your form/event POST `{ firstName, phone, countryCode }` to it (§5).
5. Create + get approval for your template (§6), or test with `hello_world` (§8).

That's the whole integration. Everything provider-specific lives in
`lib/whatsapp.ts` and the env vars; swapping providers later means editing only
that one file.
