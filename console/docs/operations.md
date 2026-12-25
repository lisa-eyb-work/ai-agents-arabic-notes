# Operations runbook

Everything an operator needs, in one page. All of it happens in the admin panel
or with `wrangler`; nothing needs a code change.

## Sign in to the admin

1. `https://eyb-agent-console.pages.dev/admin/login/`
2. Email: the value of `ADMIN_EMAIL` (currently `admin@eybtech.com`).
3. Password: the one set through `ADMIN_PASSWORD_HASH` — stored in the Vault
   entry "EYB agent console — admin login", not in the repo.

Session is a signed HttpOnly cookie (`SESSION_SECRET`), 12 hours.

## Change the provider, base URL or model

Admin → **الإعدادات** → *المزوّد والموديل*:

| Field | Notes |
| --- | --- |
| المزوّد | `groq` (default), `gemini`, `openai`, `mock` |
| Base URL | `https://api.groq.com/openai/v1` for Groq, `https://generativelanguage.googleapis.com/v1beta/openai/` for Gemini |
| اسم الموديل | must exist on that account; `openai/gpt-oss-120b` is the current Groq default |
| اسم متغير المفتاح | the **name** of the Worker secret holding the key (`GROQ_API_KEY`), never the key |

The key itself is a Pages secret: `npx wrangler pages secret put GROQ_API_KEY`.
It never reaches the browser and never appears in `settings`.

Provider health shows in the header: if the secret is missing, the dashboard
says so and the chat refuses to answer instead of pretending.

## Change the limits

Admin → **الإعدادات**:

- **حد الرسائل اليومي** — per visitor per day (currently 35). Ahmed's number.
- **سقف الموقع كله في اليوم** — 0 = open.
- **عدد الدورات السابقة** (`history_turns`) — how much history goes to the
  model. Keep it at 4: Groq's free tier rejects large prompts (5k tokens
  produced 429s; the fix was knowledge ≤ 2,600 chars, style ≤ 1,800, windowed
  history and retries at 2s and 6s).

## Change what the agent says

- **الإعدادات → تعليمات الوكيل (System prompt)** — the live prompt in D1.
- **الحماية** — guardrail rules and the on/off switch.
- **المعرفة** — the knowledge files and their sources; `npm run knowledge:sync`
  rebuilds them from eybtech.com.

After editing the prompt, send one live test message and read the reply. The
prompt is the only thing between the model and the visitor.

## Deploy

```bash
cd console
npm test                 # must be green
npx next build
npx wrangler pages deploy out --project-name eyb-agent-console --branch main
```

D1 migrations are applied by hand through the D1 HTTP API or
`npx wrangler d1 execute eyb-console --remote --command "…"`. Never drop a
column on the live database; add and backfill.

## When something breaks

| Symptom | First check |
| --- | --- |
| "حصلت مشكلة مؤقتة" replies | provider key, provider status, `messages.blocked_reason` |
| 429 from the provider | prompt size, `history_turns`, knowledge size |
| chat works, no leads | `leads` rows with `status = draft`, and the admin `الطلبات` tab |
| admin login fails | `ADMIN_PASSWORD_HASH` was replaced; reset it and redeploy |
| everything 500 | `schema_missing` — the D1 schema is behind the code |
