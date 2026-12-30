# `console/` documentation

Everything about the app lives here. If you are reading the code for the first
time, start with `architecture.md`, then open the file for the part you are
working on.

Language is split on purpose, not by accident:

- **Arabic** (with the RTL wrapper) for learner-facing content — the part-docs
  that explain the app to Arabic-speaking readers, and anything Ahmed reads.
- **English** for engineering documentation — architecture decisions, runbooks,
  data models, the docs in this folder.

Both are correct in their place. There is no migration pending.

| File | What it covers |
| --- | --- |
| `../case-study.md` | how the published agent was built: problem, architecture, decisions, course-concept mapping, rebuild steps, limits (Arabic) |
| `architecture.md` | overall architecture + folder tree (Arabic) |
| `pages.md` | every screen: elements and states (Arabic) |
| `functions.md` | every Pages Function: input, output, errors (Arabic) |
| `database.md` | D1 schema: every table and column (Arabic) |
| `auth.md` | admin login and session (Arabic) |
| `rate-limit.md` | the daily cap: IP + visitor counters (Arabic) |
| `provider.md` | provider, model, key (Arabic) |
| `guardrails.md` | input/output guardrails (Arabic) |
| `knowledge.md` | knowledge: source, sync, size limits (Arabic) |
| `env.md` | environment variables and secrets (Arabic) |
| `local-dev.md` | running it locally, step by step (Arabic) |
| `deploy.md` | Cloudflare Pages + D1 deploy (Arabic) |
| `testing.md` | what the tests cover and how they run without a DB or key (Arabic) |
| `privacy.md` | what is stored, why, for how long, how to erase it (Arabic — visitor-facing content) |
| **`sales-agent.md`** | the sales playbook: five stages, style rules, objection library |
| **`leads.md`** | the lead table, the form, consent, scoring |
| **`handoff.md`** | WhatsApp / email card, failure path, the saved return link |
| **`visitors.md`** | visitor cookie, hashed IP, the two rate counters, referrer |
| **`funnel.md`** | the hero above the chat, the per-visitor A/B test, the conversion funnel |
| **`operations.md`** | runbook: admin login, change provider/model/limits, deploy, troubleshooting |
| `DECISIONS.md` | every decision and its reason, plus Ahmed's verbatim calls |

## Standing rules

1. **The API key never reaches the browser.** Every model call goes through
   `functions/api/chat.js`.
2. **The daily cap is not optional.** The page is open to anyone; the cap is
   what protects the key.
3. **No secrets in the repo.** `.env.example` only; real values live in
   Cloudflare.
4. **No SSR, no Node server.** Static export plus small JS functions.
5. **Nothing is written to the company site.** Knowledge is read from
   `llms.txt` and the `/ar` pages only.
6. **Every number the agent says must exist in `knowledge/` with its source.**
   No invented clients, prices, deadlines or scarcity.
