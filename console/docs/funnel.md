# Funnel: the hero and the A/B test

The chat is the last step of the funnel, not the funnel itself. Two things sit
around it.

Code: `src/components/ChatApp.tsx` (`.hero`, `.resume-box`),
`functions/lib/ab.js`, `functions/api/config.js`,
`functions/api/admin/stats.js`, `src/components/admin/SettingsTab.tsx`.

## 1. The hero above the chat

Three lines, nothing more:

- the promise: **نظام مكتوب النطاق، مسلَّم على مراحل، ومختبر قبل التسليم**
- the proof: **لأكتر من ٥٠ عميل في مصر والخليج** — the figure published on
  `/ar` of eybtech.com, recorded with its source in `knowledge/01-about.md`
- one invitation: tell us the problem, we will tell you the first thing you need

Every claim in the hero has to be traceable to `knowledge/`. No number that is
not published, no logo wall, no fake urgency.

## 2. A/B on the opening line

- Assignment is **per visitor**, not per session: a new visitor gets a random
  variant 50/50 and keeps it (`visitors.variant`). Comparing two groups of
  people beats comparing the same person twice.
- `settings.welcome_message` is variant A, `settings.welcome_message_b` is
  variant B. Empty B = the test is off and everyone gets A.
- `pickWelcome()` in `functions/lib/ab.js` picks the line; `/api/config`
  returns both the line and the variant.
- The conversation stores the variant too (`conversations.variant`), so the
  funnel can be split by variant later.
- Both lines are edited in the admin settings tab.

## 3. Conversion funnel in the admin

`GET /api/admin/stats` returns `funnel`, one row per variant:

| Column | Meaning |
| --- | --- |
| `conversations` | conversations started |
| `talked` | conversations with at least one visitor message |
| `contactRequests` | conversations that produced a lead row |
| `leads` | leads with status `submitted` / `contacted` / `won` |
| `rate` | `contactRequests / talked`, in percent |

Rendered as a table at the top of the settings tab. Live reading on 25 Dec 2026:
`{"variant":"a","conversations":67,"talked":66,"contactRequests":10,"leads":4,"rate":15}`.

Nothing in the funnel is estimated. If a number looks wrong, the query in
`functions/api/admin/stats.js` is the single source of truth.
