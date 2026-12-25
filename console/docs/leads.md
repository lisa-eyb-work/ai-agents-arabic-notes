# Leads

A lead is one conversation that reached "someone should contact me". It is the
only thing the business actually needs out of the chat, so it gets its own
table, its own admin tab and its own scoring.

Code: `functions/lib/leads.js`, `functions/api/lead.js`,
`src/components/LeadForm.tsx`, `src/components/admin/LeadsTab.tsx`.

## Table

`schema.sql` → `leads`. One row per conversation (`conversation_id` is UNIQUE).

| Field | Meaning |
| --- | --- |
| `status` | `draft` (agent opened it) → `submitted` (visitor sent the form) → `contacted` / `won` / `lost` |
| `requested_at` | when the visitor asked for contact |
| `name`, `contact`, `contact_kind` | what the visitor typed; `contact_kind` is `phone` or `email` |
| `company` | optional |
| `service` | `web` / `ai` / `consulting` / `unsure` |
| `problem` | their words, trimmed to 400 chars |
| `timeline` | `now` / `quarter` / `later` / `unsure` |
| `budget_band` | `small` / `medium` / `large` / `unsure` — **a band, never a number** (Ahmed's decision) |
| `score` | 0–100, see below |
| `summary` | two lines built from the visitor's own words, used for the WhatsApp link |
| `consent`, `consent_at` | the checkbox in the form; nothing is submitted without it |
| `source` | `chat` |

## How a lead is created

1. The model appends a hidden marker to its reply when the visitor asks for
   contact: `[[CONTACT_REQUEST]]` plus an optional `[[LEAD]]{json}[[/LEAD]]`
   block with the qualification fields.
2. `parseAssistantReply()` strips the markers from the text the visitor sees and
   returns `{contactRequested, draft}`. Any leftover `[[…]]` fragment is removed
   too — an unclosed `[[LEAD]]` once leaked raw JSON into a live chat bubble.
3. `upsertDraftLead()` writes a `draft` row. The form opens pre-filled.
4. `POST /api/lead` validates (name, contact, consent) and flips the row to
   `submitted`.

## Scoring

`scoreLead()` in `functions/lib/leads.js`: contact +20, name +10, company +5,
known service +15, problem longer than 20 chars +20, timeline `now` +20 /
`quarter` +12 / `later` +5, budget band `large` +15 / `medium` +12 / `small` +6.
Capped at 100. It ranks the admin list; it never changes what the agent says.

## Admin tab

`الطلبات` shows status, score, contact, service, timeline, band and the summary,
with the WhatsApp deep link and the conversation id. Status can be changed from
the tab; the change is what feeds the conversion funnel.
