# Visitor tracking

The goal is continuity: the same person gets one thread across reloads, and the
daily cap follows the person, not the tab.

Code: `functions/lib/visitors.js`, `functions/api/config.js`,
`functions/api/chat.js`, `functions/lib/rate-limit.js`,
`src/components/admin/VisitorsTab.tsx`.

## Identity

- First visit sets a first-party cookie `eyb_vid` — a UUID,
  `HttpOnly; SameSite=Lax; Secure; Max-Age=31536000`.
- `visitors` row: `id`, `ip_hash`, `first_seen`, `last_seen`, `sessions`,
  `conversations`, `country`, `city`, `referrer`, `variant`.
- The raw IP is **never stored**. Only `SHA-256(IP_SALT + ip)`.
- `referrer` is the first `Referer` header we saw (LinkedIn, Google, direct).
- `country` / `city` come from Cloudflare's `cf-ipcountry` and `cf-ipcity`.

## The daily cap runs on two counters

| Counter key | Protects against | Stored in |
| --- | --- | --- |
| `ip:<sha256>` | a new tab, a cleared cookie, or a script | `rate_limits` |
| `v:<visitor_id>` | the visitor changing networks mid-day | `rate_limits` |

`/api/chat` bumps both and enforces the stricter one. `/api/config` reads the
same two counters and returns the stricter number as `remaining`, so the number
in the header is the number that will actually be enforced.

**Why both:** with only the visitor key, deleting the cookie mints a brand-new
allowance (the limit becomes decorative). With only the IP key, a visitor who
switches from Wi-Fi to mobile data gets a second allowance. Both is the only
version that holds.

A global counter (`__global__`) caps the whole site per day and protects the
API key.

## Admin

`الزوار` lists visitors with first/last seen, sessions, conversations, country,
referrer and the conversations attached to each. Reads only; no mutation.

## Privacy

The two sentences under the chat are Ahmed's approved text and must stay
together with the link to `/privacy/`:

> بنحتفظ بالمحادثة ونراجعها آليًا لتحسين دقة الردود، وبنستخدم بيانات تقنية عن الاستخدام.
> بنستخدم بيانات تقنية عن زيارتك عشان نربط محادثاتك ببعضها ونكمّل معاك.

The page `/privacy/` explains what is stored, why, that conversations are
linked, the retention period, and how to ask for deletion.
