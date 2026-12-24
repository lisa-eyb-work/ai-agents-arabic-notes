<div dir="rtl" align="right">

# المزوّد والموديل

## الشكل

كل المزوّدين بيتكلموا **OpenAI Chat Completions**: `POST {base_url}/chat/completions` بمفتاح `Authorization: Bearer`. عشان كده المزوّد والـbase_url والموديل كلهم إعدادات في اللوحة، مش كود.

## الافتراضي

**وضع الديمو (`mock`)** — ردود ثابتة من غير أي موديل، عشان الصفحة العامة تشتغل قبل ما المفتاح يتضبط. الردود بتتسجل في السجل بعلامة `demo`، واللوحة بتعرض تنبيه إن وضع الديمو شغال.

**المزوّد الحقيقي المقترح: Groq** — `https://api.groq.com/openai/v1`، موديل `openai/gpt-oss-120b`.
اتأكدت إن الموديل ده موجود في قائمة موديلات Groq الحالية (دوكس Groq، 25 ديسمبر 2026). ومتوافق كمان مع `.env.example` بتاع الريبو.

## المزوّدين الجاهزين في اللوحة

| المفتاح | الـBase URL | الموديل الافتراضي |
| --- | --- | --- |
| `mock` | — | `demo` (بدون نداء خارجي) |
| `groq` | `https://api.groq.com/openai/v1` | `openai/gpt-oss-120b` |
| `openai` | `https://api.openai.com/v1` | `gpt-4o-mini` |
| `openrouter` | `https://openrouter.ai/api/v1` | `meta-llama/llama-3.3-70b-instruct:free` |
| `gemini` | `https://generativelanguage.googleapis.com/v1beta/openai` | `gemini-2.0-flash` |
| `custom` | — | — |

القيم دي اقتراحات بتتملا في الفورم، وكلها قابلة للتعديل. تغيير المزوّد مش محتاج نشر.

## المفتاح

- بيتقرا من متغيّر بيئة اسمه موجود في `settings.api_key_env` (افتراضي `AI_API_KEY`).
- **مش بيتخزن في القاعدة ولا بيرجع في أي رد.** اللوحة بتعرض «مضبوط/مش مضبوط» بس.
- تغيير المفتاح = تغيير متغير على Cloudflare، مش تعديل كود.
- لو المفتاح مش مضبوط: `502 provider_error` مع رسالة محترمة للزائر، و`no_key` في السجل.

## المهلة والأخطاء

مهلة 25 ثانية (`AbortController`). الأكواد: `no_key`، `no_base_url`، `upstream_error` (مع status المزوّد)، `timeout`، `network`، `bad_response`.
نص خطأ المزوّد بيتقص لـ800 حرف وبيتحفظ في السجل — **مش بيتبعت للزائر** (ممكن يكون فيه تفاصيل حساب أو حدود).

</div>
