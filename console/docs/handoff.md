# Handoff

Handoff is the card that turns a chat into a conversation with a human. It
appears in two situations, and both matter.

Code: `functions/api/chat.js` (both paths), `src/components/ChatApp.tsx`
(`.handoff-card`, `.resume-box`).

## 1. The visitor asked for contact

When the model sets `[[CONTACT_REQUEST]]`, the response carries
`stage: 'contact_requested'` and a `handoff` object:

| Field | Content |
| --- | --- |
| `whatsappUrl` | `https://wa.me/201150466277?text=<summary>` — the visitor's own words, URL-encoded |
| `email` | `info@eybtech.com` |
| `summary` | two lines: "زائر من الموقع طلب التواصل. من كلامه: …" |
| `resumeUrl` | the saved link (`/?c=<return_token>`) |

The card renders above the lead form: WhatsApp button, email link, and the
saved-link box with a copy button.

## 2. The provider failed

If the model call fails (429, 5xx, timeout, missing key), the visitor does not
get a dead chat. `chat.js` builds the same card from the visitor's last six
messages and returns it with the error (`provider_error`, HTTP 502). The chat
stays open, so they can keep talking or jump to WhatsApp.

This is deliberate: the moment of failure is the hottest moment in the funnel.
A "temporary problem" bubble alone throws it away.

Covered by `tests/chat.test.js` ("مزوّد مش متاح"): a failing provider returns
HTTP 502 with `error: 'provider_error'`, the visitor-facing message carries
`info@eybtech.com`, and the provider key never appears in the response body.

## The saved link (return path)

Ahmed's decision: the return path is a **saved link, no email**.

- `conversations.return_token` — 32 random bytes, hex, unique index.
- Created the first time a handoff happens (`ensureReturnToken()` in
  `functions/lib/resume.js`).
- `GET /api/resume?c=<token>` returns the last 40 messages of that conversation.
  Anything that is not 64 hex characters is rejected with 400 before touching
  the database.
- Opening the link puts the conversation id back in `sessionStorage`, so the
  visitor continues where they stopped.

## WhatsApp number

`201150466277` — the number published on eybtech.com, hard-coded in
`functions/api/chat.js` as `WHATSAPP_NUMBER`. Change it there and in
`knowledge/05-contact.md` together.
